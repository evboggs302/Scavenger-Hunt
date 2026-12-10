import { Button, Group } from "@mantine/core";
import { useFiltersFormContext } from "../hooks/useFiltersFormContext";
import { useCallback } from "react";
import { ClueFilter } from "./Filters/ClueFilter";
import { TeamFilter } from "./Filters/TeamFilter";

export const ResultsFilters: React.FC = () => {
  const { reset } = useFiltersFormContext();
  const resetFilters = useCallback(() => reset(), [reset]);

  return (
    <Group justify="flex-end" align="flex-end" preventGrowOverflow={false}>
      <ClueFilter />
      <TeamFilter />
      <Button color="yellow" onClick={resetFilters} mb={8}>
        Reset
      </Button>
    </Group>
  );
};
