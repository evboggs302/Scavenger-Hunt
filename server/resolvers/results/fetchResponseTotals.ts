import { ResultsFilters } from "@generated/graphql";
import { throwResolutionError } from "@utils/apolloErrorHandlers";
import { loadResultsAnalytics } from "./loadResultsAnalytics";

type FetchResponseTotalsArg = {
  filters: ResultsFilters[];
  huntId: string;
};

/**
 * Fetch the TOTAL_RESPONSES based on the provided the FILTERS and the HUNT_ID
 * @returns Total number of responses
 */
export const fetchResponseTotals = async ({
  filters,
  huntId,
}: FetchResponseTotalsArg): Promise<number> => {
  try {
    const summary = await loadResultsAnalytics({ huntId, filters });
    return summary.totalResponses;
  } catch (err) {
    return throwResolutionError({
      message: "Unable to provide results for the given filters.",
      location: "fetchResponseTotals",
      err,
    });
  }
};
