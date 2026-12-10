import { useCallback } from "react";
import { Button, Group, Modal, Text } from "@mantine/core";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { useDeleteResponsesByHuntMutation } from "@features/responses/hooks/useDeleteResponsesByHuntMutation";

type DeleteDialogProps = {
  handleClose: () => void;
};

export const DeleteResponsesDialog = ({ handleClose }: DeleteDialogProps) => {
  const [deleteResponses, { loading: deleteLoading, error: deleteError }] =
    useDeleteResponsesByHuntMutation();

  const handleDeleteAll = useCallback(async () => {
    try {
      await deleteResponses();
    } finally {
      handleClose();
    }
  }, [deleteResponses, handleClose]);

  return (
    <Modal
      opened
      onClose={handleClose}
      closeOnClickOutside={false}
      closeOnEscape={false}
      withCloseButton={false}
      title={<span data-testid="delete-responses-title">Delete hunt</span>}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void handleDeleteAll();
        }}
      >
        {deleteError && <TryAgainAlert message={deleteError.message} />}
        <Text>
          Are you sure you want to delete ALL responses?
          <br />
          <i>This cannot be undone.</i>
        </Text>
        <Group justify="flex-end" mt="md">
          <Button type="button" variant="subtle" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" color="red" loading={deleteLoading}>
            Delete
          </Button>
        </Group>
      </form>
    </Modal>
  );
};
