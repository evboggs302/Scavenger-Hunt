import { FilterSource, type ResultsFilters } from "@generated/graphql";
import { ClueModel } from "@models/clues";
import { HuntModel } from "@models/hunts";
import { ResponseModel } from "@models/responses";
import { TeamModel } from "@models/teams";
import { createBsonObjectId } from "@utils/transforms/createBsonObjectId";
import {
  normalizeFilters,
  objectIdConstraint,
  scopeCacheKey,
} from "./resultsFilters";
import { summarizeResults, type AnalyticsSummary } from "./summarizeResults";

export type ResultsScope = {
  huntId: string;
  filters?: ResultsFilters[] | null;
};

const inflight = new Map<string, Promise<AnalyticsSummary>>();

const emptySummary = () =>
  summarizeResults({
    responses: [],
    clues: [],
    huntStartMs: null,
  });

const queryResultsAnalytics = async ({
  huntId,
  filters,
}: ResultsScope): Promise<AnalyticsSummary> => {
  const normalized = normalizeFilters(filters);
  const teamConstraint = objectIdConstraint(normalized, FilterSource.Team);
  const clueConstraint = objectIdConstraint(normalized, FilterSource.Clue);

  if (
    (teamConstraint.active && teamConstraint.ids.length === 0) ||
    (clueConstraint.active && clueConstraint.ids.length === 0)
  ) {
    return emptySummary();
  }

  const huntObjectId = createBsonObjectId(huntId);
  const teamQuery = {
    hunt_id: huntObjectId,
    ...(teamConstraint.active ? { _id: { $in: teamConstraint.ids } } : {}),
  };

  const [hunt, teams, clues] = await Promise.all([
    HuntModel.findById(huntObjectId, { start_date: 1 }).exec(),
    TeamModel.find(teamQuery, { _id: 1 }).exec(),
    ClueModel.find(
      { hunt_id: huntObjectId },
      { _id: 1, order_number: 1 }
    ).exec(),
  ]);

  const responses = await ResponseModel.find({
    team_id: { $in: teams.map((team) => team._id) },
  }).exec();

  return summarizeResults({
    responses: responses.map((response) => ({
      teamId: response.team_id.toString(),
      clueId: response.clue_id.toString(),
      timeReceived: new Date(response.time_received).getTime(),
      correct: response.correct === true,
    })),
    clues: clues.map((clue) => ({
      id: clue._id.toString(),
      orderNumber: clue.order_number,
    })),
    huntStartMs: hunt?.start_date ? new Date(hunt.start_date).getTime() : null,
    teamIds: teamConstraint.active
      ? teamConstraint.ids.map((id) => id.toString())
      : undefined,
    clueIds: clueConstraint.active
      ? clueConstraint.ids.map((id) => id.toString())
      : undefined,
  });
};

/**
 * Loads responses for a hunt once per distinct filter set. Parallel analytics
 * field resolvers for the same scope share the in-flight query.
 */
export const loadResultsAnalytics = (
  scope: ResultsScope
): Promise<AnalyticsSummary> => {
  const key = scopeCacheKey(scope);
  const existing = inflight.get(key);
  if (existing) return existing;

  const pending = queryResultsAnalytics(scope).finally(() => {
    inflight.delete(key);
  });
  inflight.set(key, pending);
  return pending;
};
