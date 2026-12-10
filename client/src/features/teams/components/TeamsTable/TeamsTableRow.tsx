import { useCallback, useState } from "react";
import { Button, Table } from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";
import { Team } from "@generated/graphql";
import { useDeleteSingleTeamMutation } from "@features/teams/hooks/useDeleteSingleTeamMutation";
import { UpdateTeamsDialog } from "../UpdateTeamDialog/UpdateTeamDialog";

type TeamsTableRowProps = {
  team: Team;
};

export const TeamsTableRow = ({
  team: { _id, members, device_number, recall_sent },
}: TeamsTableRowProps) => {
  const { hunt } = useHuntFragment();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [deleteTeam, { error }] = useDeleteSingleTeamMutation();

  const handleDelete = useCallback(async () => {
    try {
      await deleteTeam(_id);
    } catch {
      throw Error(error?.stack);
    }
  }, [_id, deleteTeam, error?.stack]);

  return (
    <>
      <Table.Td style={{ maxWidth: 220 }}>{members.join(", ")}</Table.Td>
      <Table.Td>{device_number}</Table.Td>
      <Table.Td>
        {recall_sent ? (
          <IconCheck size={18} color="var(--mantine-color-green-6)" />
        ) : (
          "---"
        )}
      </Table.Td>
      <Table.Td>{_id}</Table.Td>
      <Table.Td>
        {!hunt.is_active && (
          <>
            <Button
              type="button"
              variant="outline"
              size="compact-sm"
              onClick={() => setIsEditDialogOpen(true)}
              style={{ marginRight: 4 }}
            >
              Edit
            </Button>
            <Button
              type="button"
              variant="subtle"
              color="red"
              size="compact-sm"
              onClick={handleDelete}
            >
              Delete
            </Button>
          </>
        )}
      </Table.Td>
      {isEditDialogOpen && (
        <UpdateTeamsDialog
          team_id={_id}
          team={{ device_number, members }}
          handleClose={() => setIsEditDialogOpen(false)}
        />
      )}
    </>
  );
};
