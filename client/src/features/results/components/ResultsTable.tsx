import { Box } from "@mantine/core";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { CircularLoading } from "@lib/components/Loading/CircularLoading";
import { Table } from "@lib/components/Table/Table";
import { useGetFilteredResults } from "../hooks/useGetFilteredResults";
import { useFiltersFormValues } from "../hooks/useFiltersFormValues";
import { toResultsRows } from "../utils/toResultsRows";
import { ResultsTableHeader } from "./ResultsTableHeader";
import { ResultsTableRow } from "./ResultsTableRow";

export const ResultsTable = () => {
  const { data, previousData, loading, error } = useGetFilteredResults();
  const { clueFilter, teamFilter } = useFiltersFormValues();
  const rows = toResultsRows((data ?? previousData)?.results, {
    clueIds: clueFilter,
    teamIds: teamFilter,
  });
  const filterKey = [
    (teamFilter ?? []).join("\u0000"),
    (clueFilter ?? []).join("\u0000"),
  ].join("|");

  if (loading && rows.length === 0) {
    return <CircularLoading />;
  }

  if (error && rows.length === 0) {
    return <TryAgainAlert message="Unable to load results." />;
  }

  return (
    <Box style={{ display: "flex", height: "100%", width: "100%" }}>
      <Table
        key={filterKey}
        data={rows}
        data-testid="results-table"
        fixedHeader={ResultsTableHeader}
        itemContent={(_index, row) => (
          <ResultsTableRow key={row.id} row={row} />
        )}
        emptyPlaceholderText="No results to display yet."
      />
    </Box>
  );
};
