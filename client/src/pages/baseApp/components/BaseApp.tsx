import { Outlet } from "react-router";
import { Box, Stack } from "@mantine/core";
import { AppNavbar } from "@pages/baseApp/components/AppNavbar";
import { SideMenu } from "./SideMenu/SideMenu";
import { Header } from "./Header";

export const BaseApp = () => {
  return (
    <Box w="100%" display="flex">
      <SideMenu />
      <AppNavbar />
      <Box component="main" display="flex" flex="1" h="97vh">
        <Stack
          gap="md"
          align="center"
          mx="1.5rem"
          pb="2.5rem"
          mt={{ base: "4rem", md: 0 }}
          flex="1"
        >
          <Header />
          <Outlet />
        </Stack>
      </Box>
    </Box>
  );
};
