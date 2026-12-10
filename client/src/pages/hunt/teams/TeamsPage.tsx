import { Box, Divider } from "@mantine/core";
import { CreateTeamsButton } from "@features/teams/components/CreateTeamsButton";
import { DeleteAllTeamsButton } from "@features/teams/components/DeleteAllTeamsButton";
import { TeamsTable } from "@features/teams/components/TeamsTable/TeamsTable";

export const TeamsPage = () => {
  return (
    <>
      <Box style={{ display: "flex", justifyContent: "flex-end" }}>
        <CreateTeamsButton />
        <DeleteAllTeamsButton />
      </Box>
      <Divider my={10} />
      <TeamsTable />
    </>
  );
};
