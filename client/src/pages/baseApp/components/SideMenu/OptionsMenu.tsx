import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router";
import {
  ActionIcon,
  Avatar,
  Box,
  Group,
  NavLink,
  Stack,
  Text,
  Tooltip,
} from "@mantine/core";
import {
  IconLogout,
  IconSettings,
  IconUser,
  IconWallet,
} from "@tabler/icons-react";
import { useLogoutMutation } from "@features/auth/hooks/useLogoutMutation";
import { useUserContext } from "@lib/context/UserContext";

export const OptionsMenu = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { data } = useUserContext();
  const [logoutUser] = useLogoutMutation();
  const user = data?.user;

  const handleLogout = useCallback(async () => {
    try {
      await logoutUser();
    } catch (err) {
      console.log(err);
    }
  }, [logoutUser]);

  return (
    <Stack gap={0}>
      <NavLink
        label="Profile"
        leftSection={<IconUser size={18} />}
        active={pathname.startsWith("/app/profile")}
        onClick={() => navigate("/app/profile")}
      />
      <NavLink
        label="Account"
        leftSection={<IconWallet size={18} />}
        active={pathname.startsWith("/app/account")}
        onClick={() => navigate("/app/account")}
      />
      <NavLink
        label="Settings"
        leftSection={<IconSettings size={18} />}
        active={pathname.startsWith("/app/settings")}
        onClick={() => navigate("/app/settings")}
      />
      <Group gap={12} wrap="nowrap" align="center" px={12} py={6}>
        <Avatar
          size={32}
          alt={user?.first_name}
          src="/static/images/avatar/7.jpg"
        />
        <Box style={{ flex: 1, minWidth: 0 }}>
          <Text size="sm" fw={500} lh="16px" truncate>
            {`${user?.first_name ?? ""} ${user?.last_name ?? ""}`.trim()}
          </Text>
          <Text size="xs" c="dimmed" truncate>
            {user?.user_name}
          </Text>
        </Box>
        <Tooltip label="Logout" position="right">
          <ActionIcon
            variant="subtle"
            aria-label="Logout"
            data-testid="logout-menu-item"
            onClick={handleLogout}
          >
            <IconLogout size={18} />
          </ActionIcon>
        </Tooltip>
      </Group>
    </Stack>
  );
};
