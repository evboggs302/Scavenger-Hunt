import { useCallback, type FormEvent } from "react";
import { Button, Group, Modal, Text } from "@mantine/core";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { useDeleteAllTeamsMutation } from "../../hooks/useDeleteAllTeamsMutation";

type DeleteDialogProps = {
  handleClose: () => void;
};

export const DeleteAllTeamsDialog = ({ handleClose }: DeleteDialogProps) => {
  const [deleteAll, { error, loading }] = useDeleteAllTeamsMutation();

  const handleDeleteAll = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      try {
        await deleteAll();
        handleClose();
      } catch {
        return;
      }
    },
    [deleteAll, handleClose]
  );

  return (
    <Modal
      opened
      onClose={handleClose}
      title={<span data-testid="create-hunt-title">Delete teams</span>}
    >
      <form onSubmit={handleDeleteAll}>
        {error && <TryAgainAlert message={error.message} />}
        <Text>
          Are you sure you want to delete ALL teams?
          <br />
          <i>This cannot be undone.</i>
        </Text>
        <Group justify="flex-end" mt="md">
          <Button type="button" variant="subtle" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="subtle"
            color="red"
            disabled={loading}
            loading={loading}
          >
            Delete
          </Button>
        </Group>
      </form>
    </Modal>
  );
};
