import { useCallback } from "react";
import { useNavigate } from "react-router";
import { Menu } from "@mantine/core";
import { IconDotsVertical, IconLogout } from "@tabler/icons-react";
import { MenuButton } from "../MenuButton";
import { useLogoutMutation } from "@features/auth/hooks/useLogoutMutation";

export const OptionsMenu = () => {
  const navigate = useNavigate();
  const [logoutUser] = useLogoutMutation();

  const navigateToProfile = () => navigate("/app/profile");
  const navigateToAccount = () => navigate("/app/account");
  const navigateToSettings = () => navigate("/app/settings");

  const handleLogout = useCallback(async () => {
    try {
      await logoutUser();
    } catch (err) {
      console.log(err);
    }
  }, [logoutUser]);

  return (
    <Menu position="bottom-end" width={200} shadow="md">
      <Menu.Target>
        <MenuButton
          aria-label="Open menu"
          data-testid="open-additional-options"
        >
          <IconDotsVertical size={18} />
        </MenuButton>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item onClick={navigateToProfile}>Profile</Menu.Item>
        <Menu.Item onClick={navigateToAccount}>Account</Menu.Item>
        <Menu.Item onClick={navigateToSettings}>Settings</Menu.Item>
        <Menu.Divider />
        <Menu.Item
          data-testid="logout-menu-item"
          onClick={handleLogout}
          rightSection={<IconLogout size={16} />}
        >
          Logout
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};
