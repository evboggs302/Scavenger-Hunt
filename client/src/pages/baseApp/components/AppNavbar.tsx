import { Link } from "react-router";
import { Box, Group, ThemeIcon, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconLayoutDashboard, IconMenu2 } from "@tabler/icons-react";
import { SideMenuMobile } from "./SideMenu/SideMenuMobile";
import { MenuButton } from "./MenuButton";

export const AppNavbar = () => {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <Box
      component="header"
      hiddenFrom="md"
      pos="fixed"
      top={0}
      left={0}
      right={0}
      px="sm"
      py="sm"
      bg="var(--mantine-color-body)"
      style={{
        zIndex: 100,
        borderBottom: "1px solid var(--mantine-color-default-border)",
      }}
    >
      <Group justify="space-between" wrap="nowrap" gap="xs">
        <Group gap="xs" wrap="nowrap">
          <CustomIcon />
          <Link to="/app" style={{ textDecoration: "none", color: "inherit" }}>
            <Title order={1} size="h4">
              Dashboard
            </Title>
          </Link>
        </Group>
        <MenuButton aria-label="menu" onClick={open}>
          <IconMenu2 size={18} />
        </MenuButton>
      </Group>
      <SideMenuMobile opened={opened} onClose={close} />
    </Box>
  );
};

export const CustomIcon = () => {
  return (
    <ThemeIcon
      size={24}
      radius="xl"
      variant="gradient"
      gradient={{ from: "blue.4", to: "blue.8", deg: 135 }}
    >
      <IconLayoutDashboard size={14} />
    </ThemeIcon>
  );
};
