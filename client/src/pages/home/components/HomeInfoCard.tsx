import type { ComponentType } from "react";
import { Box, Card, Text, ThemeIcon, Title } from "@mantine/core";

export type HomeInfoCardProps = {
  content: string;
  icon: ComponentType<{ size?: number }>;
  mediaLocation: "start" | "end";
  title: string;
};

export const HomeInfoCard = ({
  content,
  icon: Icon,
  mediaLocation,
  title,
}: HomeInfoCardProps) => {
  const media = (
    <ThemeIcon
      data-testid="home-info-card-media"
      variant="light"
      size={56}
      radius="md"
      style={{ flexShrink: 0 }}
    >
      <Icon size={28} />
    </ThemeIcon>
  );

  return (
    <Card
      data-testid="home-info-card"
      withBorder
      padding="lg"
      radius="md"
      w="100%"
      maw="100%"
      miw={0}
      display="flex"
      style={{
        flexDirection: "row",
        alignItems: "flex-start",
        gap: "1.25rem",
      }}
    >
      {mediaLocation === "start" && media}
      <Box flex={1} miw={0}>
        <Title order={4}>{title}</Title>
        <Text c="dimmed" mt="xs">
          {content}
        </Text>
      </Box>
      {mediaLocation === "end" && media}
    </Card>
  );
};
