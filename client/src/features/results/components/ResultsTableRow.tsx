import type { CSSProperties } from "react";
import { Table } from "@mantine/core";
import { TextTableCell } from "@lib/components/Table/TextTableCell";
import { formatResponseTime } from "../utils/formatResponseTime";
import type { ResultsRow } from "../utils/toResultsRows";

type ResultsTableRowProps = {
  row: ResultsRow;
};

export const ResultsTableRow = ({ row }: ResultsTableRowProps) => {
  const emphasize = row.scope === "Hunt";
  const cellStyle: CSSProperties | undefined = emphasize
    ? { fontWeight: 700 }
    : undefined;
  const numericStyle: CSSProperties = {
    textAlign: "center",
    fontWeight: emphasize ? 700 : undefined,
  };

  return (
    <>
      <Table.Td style={cellStyle}>{row.scope}</Table.Td>
      <TextTableCell sx={{ maxWidth: 360, fontWeight: emphasize ? 700 : 400 }}>
        {row.name}
      </TextTableCell>
      <Table.Td style={numericStyle}>{row.totalResponses}</Table.Td>
      <Table.Td style={numericStyle}>
        {row.totalResponses === 0 ? "—" : row.rejectionRatio}
      </Table.Td>
      <Table.Td style={numericStyle}>
        {formatResponseTime(row.avgResponseTime)}
      </Table.Td>
    </>
  );
};
