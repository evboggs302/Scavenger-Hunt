import { useLocation } from "react-router";
import { Group } from "@mantine/core";
import { CreateHuntButton } from "@features/hunts/components/CreateHuntDialog/CreateHuntButton";

export const Header = () => {
  const { pathname } = useLocation();
  const onHome = pathname === "/app";
  const onHunt = pathname.startsWith("/app/hunt");

  return (
    <Group
      visibleFrom="md"
      justify="space-between"
      align="center"
      w="100%"
      maw={onHome ? 800 : onHunt ? 1200 : 1700}
      mx={onHome || onHunt ? "auto" : undefined}
      pt="sm"
      gap="md"
    >
      <CreateHuntButton />
    </Group>
  );
};
