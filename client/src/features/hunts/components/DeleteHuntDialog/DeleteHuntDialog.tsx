import { useCallback, type FormEvent } from "react";
import { Button, Group, Modal, Text } from "@mantine/core";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { useDeleteHuntMutation } from "../../hooks/useDeleteHuntMutation";

type DeleteDialogProps = {
  handleClose: () => void;
};

export const DeleteHuntDialog = ({ handleClose }: DeleteDialogProps) => {
  const [deleteHunt, { loading: deleteLoading, error: deleteError }] =
    useDeleteHuntMutation();

  const handleDeleteAll = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      try {
        await deleteHunt();
        handleClose();
      } catch {
        throw Error(deleteError?.message);
      }
    },
    [deleteError?.message, deleteHunt, handleClose]
  );

  return (
    <Modal
      opened
      onClose={handleClose}
      withCloseButton={false}
      title={<span data-testid="delete-hunt-title">Delete hunt</span>}
    >
      <form onSubmit={handleDeleteAll}>
        {deleteError && <TryAgainAlert message={deleteError.message} />}
        <Text>
          Are you sure you want to delete this hunt?
          <br />
          <Text span fs="italic">
            This cannot be undone.
          </Text>
        </Text>
        <Group justify="flex-end" mt="md">
          <Button type="button" variant="subtle" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            color="red"
            variant="subtle"
            loading={deleteLoading}
          >
            Delete
          </Button>
        </Group>
      </form>
    </Modal>
  );
};
