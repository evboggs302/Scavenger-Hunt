import TableCell from "@mui/material/TableCell";
import { TextTableCell } from "@lib/components/Table/TextTableCell";
import { formatResponseTime } from "../utils/formatResponseTime";
import type { ResultsRow } from "../utils/toResultsRows";

type ResultsTableRowProps = {
  row: ResultsRow;
};

export const ResultsTableRow = ({ row }: ResultsTableRowProps) => {
  const emphasize = row.scope === "Hunt";
  const cellSx = emphasize ? { fontWeight: 700 } : undefined;

  return (
    <>
      <TableCell sx={cellSx}>{row.scope}</TableCell>
      <TextTableCell sx={{ maxWidth: 360, fontWeight: emphasize ? 700 : 400 }}>
        {row.name}
      </TextTableCell>
      <TableCell align="right" sx={cellSx}>
        {row.totalResponses}
      </TableCell>
      <TableCell align="right" sx={cellSx}>
        {row.totalResponses === 0 ? "—" : row.rejectionRatio}
      </TableCell>
      <TableCell align="right" sx={cellSx}>
        {formatResponseTime(row.avgResponseTime)}
      </TableCell>
    </>
  );
};
