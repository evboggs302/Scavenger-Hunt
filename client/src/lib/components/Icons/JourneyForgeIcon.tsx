import { Box, Image } from "@mantine/core";
import JourneyForgePNG from "./journey_forge.png";

export const JourneyForgeIcon = ({
  hoverEffect = false,
}: {
  hoverEffect?: boolean;
}) => {
  return (
    <Box
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image
        src={JourneyForgePNG}
        alt="journey-forge-icon"
        fit="contain"
        style={{ cursor: hoverEffect ? "pointer" : undefined }}
      />
    </Box>
  );
};
