import { Box, Skeleton, Table, Text } from "@mantine/core";
import { useClueContext } from "@lib/context/ClueContext";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { PreviewCard } from "@lib/components/Cards/PreviewCard";

export const CluesPreview = () => {
  const { data, loading, error } = useClueContext();

  if (loading) {
    return <Skeleton width={210} height={60} radius={0} />;
  }

  if (error || !data?.clues) {
    return <TryAgainAlert />;
  }

  const cluesExist = data.clues.length > 0;

  return (
    <PreviewCard location="clues">
      {cluesExist && (
        <Table.ScrollContainer minWidth={650}>
          <Table aria-label="simple table">
            <Table.Thead>
              <Table.Tr>
                <Table.Th style={{ width: 80 }}>Order</Table.Th>
                <Table.Th>Description</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {data.clues.slice(0, 8).map((clue) => (
                <Table.Tr key={clue?._id}>
                  <Table.Td style={{ textAlign: "right" }}>
                    {clue?.order_number}
                  </Table.Td>
                  <Table.Th scope="row">{clue?.description}</Table.Th>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      )}
      {!cluesExist && (
        <Box style={{ minWidth: 650 }}>
          <Text fs="italic">No clues to show.</Text>
        </Box>
      )}
    </PreviewCard>
  );
};
