import { forwardRef, memo, type ComponentPropsWithoutRef } from "react";
import { clamp, omit } from "ramda";
import {
  TableVirtuoso,
  type ItemProps,
  type ScrollerProps,
  type TableBodyProps,
  type TableComponents,
  type TableProps,
  type TableVirtuosoProps,
} from "react-virtuoso";
import { Box, Table as MantineTable } from "@mantine/core";
import { EmptyPlaceholder } from "./EmptyPlaceHolder";

const Scroller = forwardRef<
  HTMLDivElement,
  Omit<ScrollerProps, "ref"> & { context?: unknown }
>((props, ref) => <Box {...omit(["context"], props)} ref={ref} />);
Scroller.displayName = "TableScroller";

const VirtuosoTable = ({
  style,
  ...props
}: TableProps & { context?: unknown }) => (
  <MantineTable
    {...omit(["context"], props)}
    style={{ borderCollapse: "separate", ...style }}
  />
);

const VirtuosoTableHead = forwardRef<
  HTMLTableSectionElement,
  ComponentPropsWithoutRef<"thead"> & { context?: unknown }
>((props, ref) => (
  <MantineTable.Thead {...omit(["context"], props)} ref={ref} />
));
VirtuosoTableHead.displayName = "VirtuosoTableHead";

const VirtuosoTableRow = <T,>(props: ItemProps<T> & { context?: unknown }) => (
  <MantineTable.Tr {...omit(["item", "context"], props)} />
);

const VirtuosoTableBody = forwardRef<
  HTMLTableSectionElement,
  Omit<TableBodyProps, "ref"> & { context?: unknown }
>((props, ref) => (
  <MantineTable.Tbody {...omit(["context"], props)} ref={ref} />
));
VirtuosoTableBody.displayName = "VirtuosoTableBody";

const customComponents: TableComponents = {
  Scroller,
  Table: VirtuosoTable,
  TableHead: VirtuosoTableHead,
  TableRow: VirtuosoTableRow,
  TableBody: VirtuosoTableBody,
};

interface AppTableProps<T> {
  emptyPlaceholderText?: string;
  data?: TableVirtuosoProps<T, unknown>["data"];
  fixedHeader?: TableVirtuosoProps<T, unknown>["fixedHeaderContent"];
  itemContent?: TableVirtuosoProps<T, unknown>["itemContent"];
  style?: TableVirtuosoProps<T, unknown>["style"];
  tableComponents?: TableVirtuosoProps<T, unknown>["components"];
}

export const Table = <T extends Record<string, any>>({
  data,
  emptyPlaceholderText,
  fixedHeader,
  itemContent,
  style,
  tableComponents,
  ...props
}: AppTableProps<T>) => {
  if (!data || (data && !data.length)) {
    fixedHeader = undefined;
  }

  function EmptyTablePlaceholder() {
    return <EmptyPlaceholder placeholderText={emptyPlaceholderText} />;
  }

  // header is 57px high
  // rows are 64px high
  // ensure that at least 1 row is renders, up to max of 10
  const height = clamp(120, 697, (data?.length || 0) * 64 + 57);

  return (
    <TableVirtuoso
      data-testid="table-virtuoso"
      style={{ height, width: "100%", overflow: "auto", ...style }}
      data={data}
      components={
        {
          ...customComponents,
          ...tableComponents,
          EmptyPlaceholder: memo(EmptyTablePlaceholder),
        } as TableVirtuosoProps<T, unknown>["components"]
      }
      fixedHeaderContent={fixedHeader}
      itemContent={itemContent}
      {...props}
    />
  );
};
