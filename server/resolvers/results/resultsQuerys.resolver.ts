import {
  FilterSource,
  type CluePayload,
  type Hunt,
  type Resolvers,
  type ResultsFilters,
  type Team,
} from "@generated/graphql";
import { calculateAverageResponseTime } from "./calculateAverageResponseTime";
import { calculateRejectionRate } from "./calculateRejectionRate";
import { throwServerError } from "@utils/apolloErrorHandlers";
import { assertHuntAccess } from "@utils/authz/assertHuntAccess";
import { fetchResponseTotals } from "./fetchResponseTotals";

const resolver: Resolvers = {
  Query: {
    getResults: async (
      _parent: unknown,
      { hunt_id },
      { user },
      { operation: { name } }
    ) => {
      const hunt = await assertHuntAccess(hunt_id, user._id, name?.value);

      try {
        return {
          ...hunt.transformWithTypename(),
        };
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
    analytics: async ({ _id }: Hunt) => {
      const [avgResponseTime, rejectionRatio, responseTotal] =
        await Promise.all([
          calculateAverageResponseTime({
            filters: [],
            huntId: _id,
          }),
          calculateRejectionRate({
            filters: [],
            huntId: _id,
          }),
          fetchResponseTotals({
            filters: [],
            huntId: _id,
          }),
        ]);

      return {
        __typename: "Analytics",
        avg_response_time: avgResponseTime,
        rejection_ratio: rejectionRatio,
        total_responses: responseTotal,
      };
    },
  },
  Team: {
    analytics: async ({ hunt_id, _id }: Team) => {
      const finalFilters: ResultsFilters[] = [
        {
          source: FilterSource.Team,
          value: _id,
        },
      ];

      const [avgResponseTime, rejectionRatio, responseTotal] =
        await Promise.all([
          calculateAverageResponseTime({
            filters: finalFilters,
            huntId: hunt_id,
          }),
          calculateRejectionRate({
            filters: finalFilters,
            huntId: hunt_id,
          }),
          fetchResponseTotals({
            filters: finalFilters,
            huntId: hunt_id,
          }),
        ]);

      return {
        __typename: "Analytics",
        avg_response_time: avgResponseTime,
        rejection_ratio: rejectionRatio,
        total_responses: responseTotal,
      };
    },
  },
  CluePayload: {
    analytics: async ({ _id, hunt_id }: CluePayload) => {
      const finalFilters: ResultsFilters[] = [
        {
          source: FilterSource.Clue,
          value: _id,
        },
      ];

      const [avgResponseTime, rejectionRatio, responseTotal] =
        await Promise.all([
          calculateAverageResponseTime({
            filters: finalFilters,
            huntId: hunt_id,
          }),
          calculateRejectionRate({
            filters: finalFilters,
            huntId: hunt_id,
          }),
          fetchResponseTotals({
            filters: finalFilters,
            huntId: hunt_id,
          }),
        ]);

      return {
        __typename: "Analytics",
        avg_response_time: avgResponseTime,
        rejection_ratio: rejectionRatio,
        total_responses: responseTotal,
      };
    },
  },
};

export default { ...resolver };
