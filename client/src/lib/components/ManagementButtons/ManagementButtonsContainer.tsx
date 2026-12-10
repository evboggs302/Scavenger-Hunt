import type { PropsWithChildren } from "react";
import { Group } from "@mantine/core";

export const ManagementButtonsContainer = ({ children }: PropsWithChildren) => {
  return (
    <Group
      justify="flex-end"
      align="center"
      gap={0}
      style={{ width: "100%", padding: 8 }}
    >
      {children}
    </Group>
  );
};
