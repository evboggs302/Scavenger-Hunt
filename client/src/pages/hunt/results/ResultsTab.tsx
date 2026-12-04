import Tab, { TabProps } from "@mui/material/Tab";
import { useResponseCount } from "@features/responses/hooks/useResponseCount";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";
import { shouldDisableResultsTab } from "./shouldDisableResultsTab";

type ResultsTabProps = TabProps;

export const ResultsTab: React.FC<ResultsTabProps> = (props) => {
  const { hunt, complete } = useHuntFragment();
  const { count, loading, error } = useResponseCount();
  const disabled = shouldDisableResultsTab({
    huntLoaded: complete,
    isActive: !!hunt?.is_active,
    markedComplete: !!hunt?.marked_complete,
    responseCount: count,
    countLoading: loading,
    countFailed: !!error,
  });

  return (
    <Tab
      {...props}
      label={props.label ?? "Results"}
      value={props.value ?? "results"}
      disabled={props.disabled || disabled}
    />
  );
};
