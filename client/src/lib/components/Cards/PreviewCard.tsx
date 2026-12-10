import type { PropsWithChildren } from "react";
import { Button, Card, Group, Text } from "@mantine/core";
import { useNavigate } from "react-router";

type PreviewCardProps = PropsWithChildren & {
  location: "teams" | "clues" | "responses";
  isLocationDisabled?: boolean;
};

export const PreviewCard = ({
  children,
  location,
  isLocationDisabled = false,
}: PreviewCardProps) => {
  const navigate = useNavigate();
  const title = location[0].toUpperCase() + location.slice(1);

  return (
    <Card withBorder style={{ minWidth: 275, margin: "14px auto" }}>
      <Group justify="space-between" align="center" wrap="nowrap" mb="sm">
        <Text size="lg" fw={500}>
          {title}
        </Text>
        <Button
          variant="outline"
          disabled={isLocationDisabled}
          onClick={() => navigate(location, { relative: "path" })}
        >
          GO TO {location.toUpperCase()}
        </Button>
      </Group>
      {children}
    </Card>
  );
};
