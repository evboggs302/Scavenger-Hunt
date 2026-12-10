import type { CSSProperties, PropsWithChildren, TdHTMLAttributes } from "react";
import { Box, type BoxProps } from "@mantine/core";

type TextTableCellProps = PropsWithChildren<{
  style?: CSSProperties;
  sx?: BoxProps["sx"];
  align?: TdHTMLAttributes<HTMLTableCellElement>["align"];
  width?: TdHTMLAttributes<HTMLTableCellElement>["width"];
  title?: string;
}>;

export const TextTableCell = ({
  style,
  sx,
  align,
  width,
  title,
  children,
}: TextTableCellProps) => {
  return (
    <Box
      component="td"
      data-testid="text-table-cell"
      title={title}
      sx={sx}
      style={{
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        textAlign:
          align === "left" ||
          align === "center" ||
          align === "right" ||
          align === "justify"
            ? align
            : undefined,
        width,
        ...style,
      }}
    >
      {children}
    </Box>
  );
};
