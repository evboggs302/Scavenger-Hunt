import type { FormEvent } from "react";
import { Button, Group, Modal, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { IconAlertCircle } from "@tabler/icons-react";

type ConfirmDeleteUserDialogProps = {
  closeDialog: () => void;
  confirm: () => Promise<void>;
};

export const ConfirmDeleteUserDialog = ({
  confirm,
  closeDialog,
}: ConfirmDeleteUserDialogProps) => {
  const isMobile = useMediaQuery("(max-width: 62em)", false);

  return (
    <Modal
      opened
      onClose={closeDialog}
      fullScreen={isMobile}
      title={
        <Group gap="xs" data-testid="delete-hunt-title" wrap="nowrap">
          <IconAlertCircle size={28} color="var(--mantine-color-red-6)" />
          <Text fw={600}>Confirm account deletion</Text>
        </Group>
      }
    >
      <form
        onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          void confirm();
        }}
      >
        <Text mb="sm">Oh no! We are sad to see you go.</Text>
        <Text mb="sm">
          You may only delete your account if you do not have an outstanding
          balance.
        </Text>
        <Text mb="sm" mt="md">
          Are you sure you want to delete your user account?
        </Text>
        <Text fs="italic" fw={500} mt="xl">
          THIS CANNOT BE UNDONE.
        </Text>
        <Group justify="flex-end" mt="lg">
          <Button type="button" variant="default" onClick={closeDialog}>
            Cancel
          </Button>
          <Button type="submit" color="red">
            Confirm delete
          </Button>
        </Group>
      </form>
    </Modal>
  );
};
