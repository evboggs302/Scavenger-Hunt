import { HttpResponse, graphql } from "msw";
import {
  FilterSource,
  GetResultsDocument,
  type ResultsFilters,
} from "@generated/graphql";
import { mockHunt } from "@msw/utils/mockHunts";
import { generateAnalytics } from "@msw/utils/generateAnalytics";

const asFilterList = (filters: unknown): ResultsFilters[] => {
  if (!Array.isArray(filters)) {
    return filters && typeof filters === "object"
      ? [filters as ResultsFilters]
      : [];
  }

  return filters.filter(
    (filter): filter is ResultsFilters => !!filter && typeof filter === "object"
  );
};

export const getHuntResultsMock = graphql.query(
  GetResultsDocument,
  ({ variables }) => {
    const filters = asFilterList(variables.filters);
    const teamIds = filters
      .filter((filter) => filter.source === FilterSource.Team)
      .map((filter) => filter.value);
    const clueIds = filters
      .filter((filter) => filter.source === FilterSource.Clue)
      .map((filter) => filter.value);

    const teams = mockHunt.teams
      .map((team, index) => ({
        ...team,
        analytics: generateAnalytics({
          total_responses: index + 1,
          avg_response_time: 60,
          rejection_ratio: 2,
        }),
      }))
      .filter((team) => teamIds.length === 0 || teamIds.includes(team._id));

    const clues = mockHunt.clues
      .map((clue) => ({
        ...clue,
        analytics: generateAnalytics({
          total_responses: 4,
          avg_response_time: 45,
          rejection_ratio: 1,
        }),
      }))
      .filter((clue) => clueIds.length === 0 || clueIds.includes(clue._id));

    const teamFiltered = teamIds.length > 0;
    const clueFiltered = clueIds.length > 0;
    const analytics = teamFiltered
      ? generateAnalytics({
          total_responses: teams.reduce(
            (sum, team) => sum + team.analytics.total_responses,
            0
          ),
          avg_response_time: 60,
          rejection_ratio: 2,
        })
      : clueFiltered
        ? generateAnalytics({
            total_responses: clues.length * 4,
            avg_response_time: 45,
            rejection_ratio: 1,
          })
        : generateAnalytics();

    return HttpResponse.json({
      data: {
        results: {
          ...mockHunt,
          analytics,
          teams,
          clues,
        },
      },
    });
  }
);
