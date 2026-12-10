import { useCallback, type ReactNode } from "react";
import {
  Avatar,
  Button,
  Divider,
  Drawer,
  Group,
  Stack,
  Text,
} from "@mantine/core";
import { IconLogout } from "@tabler/icons-react";
import { MenuContent } from "./MenuContent";
import { useLogoutMutation } from "@features/auth/hooks/useLogoutMutation";
import { useUserContext } from "@lib/context/UserContext";
import { CreateHuntButton } from "@features/hunts/components/CreateHuntDialog/CreateHuntButton";

interface SideMenuMobileProps {
  opened: boolean;
  onClose: () => void;
}

export const SideMenuMobile = ({ opened, onClose }: SideMenuMobileProps) => {
  const { data } = useUserContext();
  const [logoutUser] = useLogoutMutation();

  const handleLogout = useCallback(async () => {
    try {
      await logoutUser();
    } catch (err) {
      console.log(err);
    }
  }, [logoutUser]);

  return (
    <Drawer
      position="right"
      opened={opened}
      onClose={onClose}
      withCloseButton={false}
      size="70dvw"
      padding="md"
    >
      <Stack h="100%" gap="sm">
        <Group justify="space-between" wrap="nowrap" align="center">
          <Group gap="xs" wrap="nowrap" align="center" style={{ flex: 1 }}>
            <Avatar
              size={24}
              alt={data?.user?.first_name}
              src="/static/images/avatar/7.jpg"
            />
            <Text component="p" fw={600} size="lg">
              {`${data?.user?.first_name} ${data?.user?.last_name}`}
            </Text>
          </Group>
          <CreateHuntButton variant="small" />
        </Group>
        <Divider />
        <DrawerBody>
          <MenuContent />
          <Divider />
        </DrawerBody>
        <Button
          variant="outline"
          onClick={handleLogout}
          fullWidth
          leftSection={<IconLogout size={18} />}
        >
          Logout
        </Button>
      </Stack>
    </Drawer>
  );
};

const DrawerBody = ({ children }: { children: ReactNode }) => (
  <Stack gap="sm" flex={1}>
    {children}
  </Stack>
);
