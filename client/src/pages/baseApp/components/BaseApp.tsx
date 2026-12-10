import { Outlet } from "react-router";
import { Box, Stack } from "@mantine/core";
import { AppNavbar } from "@pages/baseApp/components/AppNavbar";
import { SideMenu } from "./SideMenu/SideMenu";
import { Header } from "./Header";

export const BaseApp = () => {
  return (
    <Box
      w="100%"
      maw="100%"
      display="flex"
      style={{ minWidth: 0, overflow: "hidden" }}
    >
      <SideMenu />
      <AppNavbar />
      <Box
        component="main"
        display="flex"
        flex="1 1 auto"
        h="100dvh"
        miw={0}
        maw="100%"
        px={{ base: "1rem", md: "1.5rem" }}
        pt={{ base: "4.5rem", md: "1.5rem" }}
        pb="2.5rem"
        style={{
          minWidth: 0,
          overflow: "hidden",
          flexDirection: "column",
        }}
      >
        <Stack
          gap="md"
          align="stretch"
          w="100%"
          maw="100%"
          miw={0}
          flex={1}
          mih={0}
          style={{ minHeight: 0, overflow: "auto" }}
        >
          <Header />
          <Outlet />
        </Stack>
      </Box>
    </Box>
  );
};
