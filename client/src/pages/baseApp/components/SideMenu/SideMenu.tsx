import { useNavigate } from "react-router";
import { Box, Divider, Stack } from "@mantine/core";
import { MenuContent } from "./MenuContent";
import { OptionsMenu } from "./OptionsMenu";
import { JourneyForgeIcon } from "@lib/components/Icons/JourneyForgeIcon";

export const SideMenu = () => {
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
        <Box flex={1} mih={0} style={{ overflow: "auto", minHeight: 0 }}>
          <MenuContent />
        </Box>
        <Box
          px="xs"
          py="xs"
          style={{
            flexShrink: 0,
            borderTop: "1px solid var(--mantine-color-default-border)",
          }}
        >
          <OptionsMenu />
        </Box>
      </Stack>
    </Box>
  );
};
