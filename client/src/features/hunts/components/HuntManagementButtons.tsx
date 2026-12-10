import { useCallback, useState } from "react";
import { Button, Group } from "@mantine/core";
import { useMarkHuntCompleted } from "../hooks/useMarkHuntCompleted";
import { useDeleteHuntMutation } from "../hooks/useDeleteHuntMutation";
import { useActivateHuntMutation } from "../hooks/useActivateHuntMutation";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";
import { useClueContext } from "@lib/context/ClueContext";
import { DeleteHuntDialog } from "./DeleteHuntDialog/DeleteHuntDialog";
import { useHuntHasCluesAndTeams } from "../hooks/useHuntHasCluesAndTeams";

export const HuntManagementButtons = () => {
  const { hunt } = useHuntFragment();
  const { loading: cluesLoading } = useClueContext();
  const { huntHasCluesAndTeams } = useHuntHasCluesAndTeams();
  const [isDeleteHuntDialogOpen, setDeleteDialogOpen] = useState(false);

  const [activateHunt, { loading: activateLoading }] =
    useActivateHuntMutation();
  const [markHuntComplete, { loading: markCompleteLoading }] =
    useMarkHuntCompleted();
  const [, { loading: deleteLoading }] = useDeleteHuntMutation();

  const toggleOpenDialog = useCallback(
    () => setDeleteDialogOpen((isOpen) => !isOpen),
    []
  );

  return (
    <>
      <Group gap="xs">
        {!hunt.is_active ? (
          <>
            {!hunt.marked_complete && (
              <Button
                variant="subtle"
                onClick={activateHunt}
                disabled={
                  deleteLoading ||
                  cluesLoading ||
                  hunt.is_active ||
                  !huntHasCluesAndTeams
                }
                loading={activateLoading}
              >
                Activate hunt
              </Button>
            )}
            <Button
              variant="outline"
              color="red"
              onClick={toggleOpenDialog}
              disabled={activateLoading || hunt.is_active}
              loading={deleteLoading}
            >
              Delete hunt
            </Button>
          </>
        ) : (
          <Button
            variant="subtle"
            onClick={markHuntComplete}
            loading={markCompleteLoading}
          >
            Complete hunt
          </Button>
        )}
      </Group>
      {isDeleteHuntDialogOpen && (
        <DeleteHuntDialog handleClose={toggleOpenDialog} />
      )}
    </>
  );
};
