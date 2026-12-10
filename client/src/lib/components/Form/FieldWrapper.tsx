import type { PropsWithChildren } from "react";
import { Box, type BoxProps } from "@mantine/core";
import type { EmotionSx } from "@mantine/emotion";

export const FieldWrapper = ({
  children,
  sx,
}: PropsWithChildren<Pick<BoxProps, "sx">>) => {
  const mergedSx = (
    typeof sx === "function"
      ? (theme, u) => ({
          margin: "14px auto",
          ...sx(theme, u),
        })
      : {
          margin: "14px auto",
          ...sx,
        }
  ) as EmotionSx;

  return <Box sx={mergedSx}>{children}</Box>;
};
