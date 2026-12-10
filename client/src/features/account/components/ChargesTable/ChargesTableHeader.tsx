import { Table } from "@mantine/core";
import { TextTableCell } from "@lib/components/Table/TextTableCell";

export const ChargesTableHeader = () => {
  return (
    <Table.Tr style={{ background: "black" }}>
      <TextTableCell>Status</TextTableCell>
      <TextTableCell>Date</TextTableCell>
      <TextTableCell sx={{ maxWidth: 220 }}>Description</TextTableCell>
      <TextTableCell>Amount</TextTableCell>
      <TextTableCell>Payment Brand</TextTableCell>
      <TextTableCell>Payment Last4</TextTableCell>
      <TextTableCell>Buttons?</TextTableCell>
    </Table.Tr>
  );
};
