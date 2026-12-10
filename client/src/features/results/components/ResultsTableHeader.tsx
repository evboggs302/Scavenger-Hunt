import { Table } from "@mantine/core";
import { TextTableCell } from "@lib/components/Table/TextTableCell";

export const ResultsTableHeader = () => {
  return (
    <Table.Tr style={{ background: "black" }}>
      <TextTableCell>Scope</TextTableCell>
      <TextTableCell sx={{ maxWidth: 360 }}>Name</TextTableCell>
      <TextTableCell>Responses</TextTableCell>
      <TextTableCell title="Average submissions until a response is marked correct">
        Rejection ratio
      </TextTableCell>
      <TextTableCell title="Average time from when a clue was sent until the next submission">
        Avg response time
      </TextTableCell>
    </Table.Tr>
  );
};
