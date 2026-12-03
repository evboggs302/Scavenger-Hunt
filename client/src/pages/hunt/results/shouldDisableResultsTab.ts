type ShouldDisableResultsTabArgs = {
  huntLoaded: boolean;
  isActive: boolean;
  markedComplete: boolean;
  responseCount: number;
  countLoading: boolean;
  countFailed: boolean;
};

/**
 * Keep the tab available once a hunt is running, finished, or has responses.
 * Disable it only when we know the hunt never started and nothing has been submitted.
 */
export const shouldDisableResultsTab = ({
  huntLoaded,
  isActive,
  markedComplete,
  responseCount,
  countLoading,
  countFailed,
}: ShouldDisableResultsTabArgs) => {
  if (!huntLoaded || countLoading || countFailed) return false;
  if (isActive || markedComplete) return false;
  return responseCount <= 0;
};
