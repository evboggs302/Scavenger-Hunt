import { ResultsFilters } from "@generated/graphql";
import { throwResolutionError } from "@utils/apolloErrorHandlers";
import { loadResultsAnalytics } from "./loadResultsAnalytics";

type CalculateRejectionRateArg = {
  filters: ResultsFilters[];
  huntId: string;
};

/**
 * Compare the TOTAL_RESPONSES with the REJECTED_RESPONSES based on the provided the FILTERS and the HUNT_ID
 * @returns Rejection rate as a decimal (e.g., 0.25 for 25%)
 */
export const calculateRejectionRate = async ({
  filters,
  huntId,
}: CalculateRejectionRateArg): Promise<number> => {
  try {
    const summary = await loadResultsAnalytics({ huntId, filters });
    return summary.rejectionRatio;
  } catch (err) {
    return throwResolutionError({
      message: "Unable to provide results for the given filters.",
      location: "calculateRejectionRate",
      err,
    });
  }
};
