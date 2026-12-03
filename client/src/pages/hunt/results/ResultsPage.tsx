import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import { ResultsFilters } from "@features/results/components/ResultsFilters";
import { ResultsTable } from "@features/results/components/ResultsTable";
import { ResultsFilterFormProvider } from "@features/results/context/ResultsFilterFormProvider";

export const ResultsPage = () => {
  return (
    <ResultsFilterFormProvider>
      <ResultsFilters />
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ px: 1, pb: 1, maxWidth: 920 }}
      >
        Totals include every submission for the selected teams and clues.
        Rejection ratio is the average number of submissions until a response is
        marked correct. Average response time is the time from when a clue was
        sent until the next submission.
      </Typography>
      <Divider sx={{ margin: "10px auto" }} />
      <ResultsTable />
    </ResultsFilterFormProvider>
  );
};
