import { ResultsFilters } from "@generated/graphql";
import { throwResolutionError } from "@utils/apolloErrorHandlers";
import { loadResultsAnalytics } from "./loadResultsAnalytics";

type CalculateAverageResponseTimeArg = {
  filters: ResultsFilters[];
  huntId: string;
};

/**
 * Compare the SENT_CLUE_TIMESTAMPS with the REPONSES based on the provided the FILTERS and the HUNT_ID
 * @returns Average response time in milliseconds
 */
export const calculateAverageResponseTime = async ({
  filters,
  huntId,
}: CalculateAverageResponseTimeArg): Promise<number> => {
  try {
    const summary = await loadResultsAnalytics({ huntId, filters });
    return summary.avgResponseTimeSeconds;
  } catch (err) {
    return throwResolutionError({
      message: "Unable to provide results for the given filters.",
      location: "calculateAverageResponseTime",
      err,
    });
  }
};
