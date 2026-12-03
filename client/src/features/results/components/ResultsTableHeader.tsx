import TableRow from "@mui/material/TableRow";
import { TextTableCell } from "@lib/components/Table/TextTableCell";

export const ResultsTableHeader = () => {
  return (
    <TableRow style={{ background: "black" }}>
      <TextTableCell>Scope</TextTableCell>
      <TextTableCell sx={{ maxWidth: 360 }}>Name</TextTableCell>
      <TextTableCell align="right">Responses</TextTableCell>
      <TextTableCell
        align="right"
        title="Average submissions until a response is marked correct"
      >
        Rejection ratio
      </TextTableCell>
      <TextTableCell
        align="right"
        title="Average time from when a clue was sent until the next submission"
      >
        Avg response time
      </TextTableCell>
    </TableRow>
  );
};
