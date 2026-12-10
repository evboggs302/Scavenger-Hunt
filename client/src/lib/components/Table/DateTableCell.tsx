import type { PropsWithChildren } from "react";
import { Box } from "@mantine/core";

export const DateTableCell = ({ children }: PropsWithChildren) => {
  return (
    <Box
      component="td"
      data-testid="date-table-cell"
      style={{ maxWidth: 210, textAlign: "center" }}
    >
      {children}
    </Box>
  );
};
