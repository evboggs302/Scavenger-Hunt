import {
  FilterSource,
  type CluePayload,
  type Hunt,
  type Resolvers,
  type ResultsFilters,
  type Team,
} from "@generated/graphql";
import { HuntModel } from "@models/hunts";
import {
  throwResolutionError,
  throwServerError,
} from "@utils/apolloErrorHandlers";
import { calculateAverageResponseTime } from "./calculateAverageResponseTime";
import { calculateRejectionRate } from "./calculateRejectionRate";
import { fetchResponseTotals } from "./fetchResponseTotals";
import { normalizeFilters } from "./resultsFilters";

type WithResultsFilters = {
  resultsFilters?: ResultsFilters[] | null;
};

const resolveAnalytics = async (huntId: string, filters: ResultsFilters[]) => {
  const [avgResponseTime, rejectionRatio, responseTotal] = await Promise.all([
    calculateAverageResponseTime({
      filters,
      huntId,
    }),
    calculateRejectionRate({
      filters,
      huntId,
    }),
    fetchResponseTotals({
      filters,
      huntId,
    }),
  ]);

  return {
    __typename: "Analytics" as const,
    avg_response_time: avgResponseTime,
    rejection_ratio: rejectionRatio,
    total_responses: responseTotal,
  };
};

const resolver: Resolvers = {
  Query: {
    getResults: async (
      _parent: unknown,
      { hunt_id, filters },
      _ctxt,
      { operation: { name } }
    ) => {
      try {
        const hunt = await HuntModel.findById(hunt_id).exec();

        if (!hunt) {
          return throwResolutionError({
            location: name?.value,
            message: "Unable to find hunt.",
          });
        }

        // Child team/clue resolvers read resultsFilters off this parent so the
        // lists and nested analytics use the same filters as the hunt summary.
        const huntWithFilters = {
          ...hunt.transformWithTypename(),
          resultsFilters: normalizeFilters(filters),
        };

        return huntWithFilters;
      } catch (err) {
        return throwServerError({
          message: "Unable to get hunts at the moment",
          location: name?.value,
          err,
        });
      }
    },
  },
  Hunt: {
    analytics: async ({ _id, resultsFilters }: Hunt & WithResultsFilters) => {
      return resolveAnalytics(String(_id), normalizeFilters(resultsFilters));
    },
  },
  Team: {
    analytics: async ({
      hunt_id,
      _id,
      resultsFilters,
    }: Team & WithResultsFilters) => {
      const clueFilters = normalizeFilters(resultsFilters).filter(
        (filter) => filter.source === FilterSource.Clue
      );

      return resolveAnalytics(String(hunt_id), [
        {
          source: FilterSource.Team,
          value: String(_id),
        },
        ...clueFilters,
      ]);
    },
  },
  CluePayload: {
    analytics: async ({
      _id,
      hunt_id,
      resultsFilters,
    }: CluePayload & WithResultsFilters) => {
      const teamFilters = normalizeFilters(resultsFilters).filter(
        (filter) => filter.source === FilterSource.Team
      );

      return resolveAnalytics(String(hunt_id), [
        {
          source: FilterSource.Clue,
          value: String(_id),
        },
        ...teamFilters,
      ]);
    },
  },
};

export default { ...resolver };
