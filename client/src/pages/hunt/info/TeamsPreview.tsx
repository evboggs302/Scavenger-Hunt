import { Box, Skeleton, Table, Text } from "@mantine/core";
import { useHuntContext } from "@lib/context/HuntContext";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { PreviewCard } from "@lib/components/Cards/PreviewCard";

export const TeamsPreview = () => {
  const { data, loading, error } = useHuntContext();

  if (loading) {
    return <Skeleton width={210} height={60} radius={0} />;
  }

  if (error || !data?.hunt.teams) {
    return <TryAgainAlert />;
  }

  const teamsExist = data.hunt.teams.length > 0;

  return (
    <PreviewCard location="teams">
      {teamsExist && (
        <Table.ScrollContainer minWidth={650}>
          <Table aria-label="simple table">
            <Table.Thead>
              <Table.Tr>
                <Table.Th style={{ width: 150 }}>Device Number</Table.Th>
                <Table.Th>Members</Table.Th>
                <Table.Th>Recall Sent</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {data.hunt.teams.slice(0, 6).map((team) => (
                <Table.Tr key={team?._id}>
                  <Table.Td style={{ textAlign: "right" }}>
                    {team?.device_number}
                  </Table.Td>
                  <Table.Th scope="row">{team?.members?.join(", ")}</Table.Th>
                  <Table.Th scope="row">{team?.recall_sent}</Table.Th>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      )}
      {!teamsExist && (
        <Box style={{ minWidth: 650 }}>
          <Text fs="italic">No teams to show.</Text>
        </Box>
      )}
    </PreviewCard>
  );
};
