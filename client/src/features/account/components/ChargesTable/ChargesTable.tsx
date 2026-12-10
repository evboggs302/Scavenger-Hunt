import { Box, Stack, Title } from "@mantine/core";
import { Table } from "@lib/components/Table/Table";
import { ChargesTableHeader } from "./ChargesTableHeader";
import { ChargesTableRow } from "./ChargesTableRow";
import { useFetchAccountTransactions } from "@pages/account/hooks/useFetchAccountTransactions";

export const ChargesTable = () => {
  const { charges } = useFetchAccountTransactions();

  const data = charges?.filter((charge) => !!charge);

  return (
    <Stack gap="sm" h="75%" w="100%">
      <Title order={5}>Charges</Title>
      <Box style={{ display: "flex", height: "100%", width: "100%" }}>
        <Table
          data={data}
          fixedHeader={ChargesTableHeader}
          itemContent={(_index, charge) => (
            <ChargesTableRow key={charge.id} charge={charge} />
          )}
          emptyPlaceholderText="No charges to display."
        />
      </Box>
    </Stack>
  );
};
