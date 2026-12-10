import { Box, Text } from "@mantine/core";

type NoCardsToShowTextProps = { type: "clues" | "teams" | "responses" };

export const NoCardsToShowText = ({ type }: NoCardsToShowTextProps) => {
  return (
    <Box style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <Text size="xl" fw={500}>{`No ${type} to show... yet!`}</Text>
    </Box>
  );
};
