import { Table } from "@lib/components/Table/Table";
import { useHuntContext } from "@lib/context/HuntContext";
import { TeamsTableHeader } from "./TeamsTableHeader";
import { TeamsTableRow } from "./TeamsTableRow";
import { Box } from "@mantine/core";

export const TeamsTable = () => {
  const { data } = useHuntContext();
  const teams = data?.hunt?.teams;

  const filteredTeams = teams?.filter((tm) => !!tm);

  return (
    <Box
      style={{
        display: "flex",
        height: "100%",
        width: "100%",
      }}
    >
      <Table
        data={filteredTeams}
        data-testid="teams-table"
        fixedHeader={TeamsTableHeader}
        emptyPlaceholderText="No teams created yet."
        itemContent={(_index, team) => (
          <TeamsTableRow key={team._id} team={team} />
        )}
      />
    </Box>
  );
};
