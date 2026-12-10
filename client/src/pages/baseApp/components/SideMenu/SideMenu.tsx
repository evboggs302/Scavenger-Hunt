import { useNavigate } from "react-router";
import { Avatar, Box, Divider, Group, Stack, Text } from "@mantine/core";
import { MenuContent } from "./MenuContent";
import { OptionsMenu } from "./OptionsMenu";
import { useUserContext } from "@lib/context/UserContext";
import { JourneyForgeIcon } from "@lib/components/Icons/JourneyForgeIcon";

export const SideMenu = () => {
  const { data } = useUserContext();
  const navigate = useNavigate();
  const navigateHome = () => navigate("/app");

  return (
    <Box
      component="nav"
      visibleFrom="md"
      w={240}
      h="100vh"
      style={{
        flexShrink: 0,
        boxSizing: "border-box",
        borderRight: "1px solid var(--mantine-color-default-border)",
      }}
    >
      <Stack h="100%" gap={0}>
        <Box
          onClick={navigateHome}
          p="sm"
          style={{
            cursor: "pointer",
            marginTop: "calc(var(--template-frame-height, 0px) + 4px)",
          }}
        >
          <JourneyForgeIcon hoverEffect />
        </Box>
        <Divider />
        <Box flex={1} style={{ overflow: "auto" }}>
          <MenuContent />
        </Box>
        <Group
          gap="xs"
          wrap="nowrap"
          p="md"
          align="center"
          style={{
            borderTop: "1px solid var(--mantine-color-default-border)",
          }}
        >
          <Avatar
            size={36}
            alt={data?.user?.first_name}
            src="/static/images/avatar/7.jpg"
          />
          <Box style={{ flex: 1, minWidth: 0 }}>
            <Text size="sm" fw={500} lh="16px">
              {`${data?.user?.first_name} ${data?.user?.last_name}`}
            </Text>
            <Text size="xs" c="dimmed">
              {data?.user?.user_name}
            </Text>
          </Box>
          <OptionsMenu />
        </Group>
      </Stack>
    </Box>
  );
};
