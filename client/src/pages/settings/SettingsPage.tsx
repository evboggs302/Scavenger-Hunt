import { useCallback } from "react";
import { Button, Group, Loader, Stack, Text, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { ConfirmDeleteUserDialog } from "./ConfirmDeleteUserDialog";
import { useDeleteUserMutation } from "./hooks/useDeleteUserMutation";

export const SettingsPage = () => {
  const [dialogOpen, { toggle, close }] = useDisclosure(false);
  const [deleteUser, { loading }] = useDeleteUserMutation();

  const handleDelete = useCallback(async () => {
    close();
    await deleteUser();
  }, [close, deleteUser]);

  return (
    <>
      <Stack gap="sm" align="flex-start">
        <Title order={1}>Settings</Title>
        <Text>Settings page content goes here.</Text>
        <Text>More settings can be added here.</Text>
        <Text>Enable AI offering here!</Text>
        <Group gap="sm">
          <Button>Save settings</Button>
          <Button
            variant="outline"
            color="gray"
            onClick={toggle}
            disabled={loading}
            leftSection={loading ? <Loader size={20} /> : null}
          >
            Delete account
          </Button>
        </Group>
      </Stack>
      {dialogOpen && (
        <ConfirmDeleteUserDialog closeDialog={close} confirm={handleDelete} />
      )}
    </>
  );
};
