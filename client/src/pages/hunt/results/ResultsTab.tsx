import type { MouseEvent, ReactNode } from "react";
import { Button } from "@mantine/core";
import { useResponseCount } from "@features/responses/hooks/useResponseCount";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";
import { shouldDisableResultsTab } from "./shouldDisableResultsTab";

type ResultsTabProps = {
  label?: ReactNode;
  value?: string;
  disabled?: boolean;
  /** Set by the parent tab list when this tab is the current route. */
  selected?: boolean;
  /** Called with the tab value so the hunt page can navigate. */
  onChange?: (event: MouseEvent<HTMLButtonElement>, value: string) => void;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
};

export const ResultsTab: React.FC<ResultsTabProps> = ({
  label = "Results",
  value = "results",
  disabled: disabledProp,
  selected,
  onChange,
  onClick,
}) => {
  const { hunt, complete } = useHuntFragment();
  const { count, loading, error } = useResponseCount();
  const disabled =
    !!disabledProp ||
    shouldDisableResultsTab({
      huntLoaded: complete,
      isActive: !!hunt?.is_active,
      markedComplete: !!hunt?.marked_complete,
      responseCount: count,
      countLoading: loading,
      countFailed: !!error,
    });

  return (
    <Button
      variant={selected ? "light" : "subtle"}
      role="tab"
      aria-selected={!!selected}
      disabled={disabled}
      onClick={(event) => {
        if (!selected && onChange) {
          onChange(event, value);
        }
        onClick?.(event);
      }}
    >
      {label}
    </Button>
  );
};
