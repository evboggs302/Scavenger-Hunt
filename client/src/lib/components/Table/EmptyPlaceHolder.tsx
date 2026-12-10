import { Box, Table } from "@mantine/core";

type EmptyPlaceholderProps = {
  placeholderText?: string;
};

export const EmptyPlaceholder = ({
  placeholderText,
}: EmptyPlaceholderProps) => {
  return (
    <Table.Tbody>
      <Table.Tr>
        <Table.Td>
          <Box
            data-testid="table-empty-placeholder"
            style={{ width: "100%", textAlign: "center", padding: 20 }}
          >
            {placeholderText ? placeholderText : "No data to display."}
          </Box>
        </Table.Td>
      </Table.Tr>
    </Table.Tbody>
  );
};
