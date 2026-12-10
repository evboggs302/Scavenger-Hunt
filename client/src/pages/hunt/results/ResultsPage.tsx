import { Divider, Text } from "@mantine/core";
import { ResultsFilters } from "@features/results/components/ResultsFilters";
import { ResultsTable } from "@features/results/components/ResultsTable";
import { ResultsFilterFormProvider } from "@features/results/context/ResultsFilterFormProvider";

export const ResultsPage = () => {
  return (
    <ResultsFilterFormProvider>
      <ResultsFilters />
      <Text size="sm" c="dimmed" px="xs" pb="xs" maw={920}>
        Totals include every submission for the selected teams and clues.
        Rejection ratio is the average number of submissions until a response is
        marked correct. Average response time is the time from when a clue was
        sent until the next submission.
      </Text>
      <Divider my={10} />
      <ResultsTable />
    </ResultsFilterFormProvider>
  );
};
