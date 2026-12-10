import { Group } from "@mantine/core";
import { CreateHuntButton } from "@features/hunts/components/CreateHuntDialog/CreateHuntButton";

export const Header = () => {
  return (
    <Group
      visibleFrom="md"
      justify="space-between"
      align="center"
      w="100%"
      maw={1700}
      pt="sm"
      gap="md"
    >
      <CreateHuntButton />
    </Group>
  );
};
