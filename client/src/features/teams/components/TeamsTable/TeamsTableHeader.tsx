import { Table } from "@mantine/core";
import { TextTableCell } from "@lib/components/Table/TextTableCell";

export const TeamsTableHeader = () => {
  return (
    <Table.Tr style={{ background: "black" }}>
      <TextTableCell sx={{ maxWidth: 220 }}>Members</TextTableCell>
      <TextTableCell>Device number</TextTableCell>
      <TextTableCell>Recall sent</TextTableCell>
      <TextTableCell>Team ID</TextTableCell>
      <TextTableCell />
    </Table.Tr>
  );
};
