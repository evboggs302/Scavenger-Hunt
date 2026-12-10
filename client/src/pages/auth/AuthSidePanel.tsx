import type { ComponentType } from "react";
import { Box, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import {
  IconAdjustments,
  IconThumbUp,
  IconTool,
  IconWand,
} from "@tabler/icons-react";
import { JourneyForgeIcon } from "@lib/components/Icons/JourneyForgeIcon";

const items: {
  icon: ComponentType<{ size?: number }>;
  title: string;
  description: string;
}[] = [
  {
    icon: IconAdjustments,
    title: "Adaptable performance",
    description:
      "Our product effortlessly adjusts to your needs, boosting efficiency and simplifying your tasks.",
  },
  {
    icon: IconTool,
    title: "Built to last",
    description:
      "Experience unmatched durability that goes above and beyond with lasting investment.",
  },
  {
    icon: IconThumbUp,
    title: "Great user experience",
    description:
      "Integrate our product into your routine with an intuitive and easy-to-use interface.",
  },
  {
    icon: IconWand,
    title: "Innovative constality",
    description:
      "Stay ahead with features that set new standards, addressing your evolving needs better than the rest.",
  },
];

export const AuthSidePanel = () => {
  return (
    <Stack gap="lg" maw={450}>
      <Box visibleFrom="md">
        <JourneyForgeIcon />
      </Box>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Group key={item.title} gap="md" align="flex-start" wrap="nowrap">
            <ThemeIcon variant="light" color="gray" size="lg" radius="md">
              <Icon size={18} />
            </ThemeIcon>
            <div>
              <Text fw={500} mb={4}>
                {item.title}
              </Text>
              <Text size="sm" c="dimmed">
                {item.description}
              </Text>
            </div>
          </Group>
        );
      })}
    </Stack>
  );
};
