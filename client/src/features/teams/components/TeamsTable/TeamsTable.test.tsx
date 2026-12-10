import type { ReactNode } from "react";
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { graphql, HttpResponse } from "msw";
import { DeleteTeamByIdDocument, GetHuntDocument } from "@generated/graphql";
import { mockHunt } from "@msw/utils/mockHunts";
import { renderWrapper } from "@test/renderWrapper";
import { testServer } from "@test/testServer";
import { TeamsTable } from "./TeamsTable";

vi.mock("react-virtuoso", async () => {
  const { Table } = await import("@mantine/core");

  return {
    TableVirtuoso: ({
      data,
      fixedHeaderContent,
      itemContent,
      components,
    }: {
      data?: Array<{ _id: string }>;
      fixedHeaderContent?: () => ReactNode;
      itemContent?: (index: number, item: { _id: string }) => ReactNode;
      components?: { EmptyPlaceholder?: () => ReactNode };
    }) => {
      if (!data?.length) {
        const Empty = components?.EmptyPlaceholder;
        return (
          <Table data-testid="table-virtuoso">{Empty ? <Empty /> : null}</Table>
        );
      }

      return (
        <Table data-testid="table-virtuoso">
          <Table.Thead>{fixedHeaderContent?.()}</Table.Thead>
          <Table.Tbody>
            {data.map((item, index) => (
              <Table.Tr key={item._id}>{itemContent?.(index, item)}</Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      );
    },
  };
});

const inactiveHunt = {
  ...mockHunt,
  is_active: false,
};

describe("TeamsTable", () => {
  it("shows the empty placeholder when the hunt has no teams", async () => {
    testServer.use(
      graphql.query(GetHuntDocument, () =>
        HttpResponse.json({
          data: { hunt: { ...inactiveHunt, teams: [] } },
        })
      )
    );

    await renderWrapper(<TeamsTable />);

    expect(
      await screen.findByTestId("table-empty-placeholder")
    ).toHaveTextContent("No teams created yet.");
  });

  it("renders team rows and deletes one", async () => {
    const deleted = vi.fn();
    const team = inactiveHunt.teams[0];

    testServer.use(
      graphql.query(GetHuntDocument, () =>
        HttpResponse.json({
          data: { hunt: { ...inactiveHunt, teams: [team] } },
        })
      ),
      graphql.mutation(DeleteTeamByIdDocument, () => {
        deleted();
        return HttpResponse.json({ data: { wasDeleted: true } });
      })
    );

    await renderWrapper(<TeamsTable />);

    expect(await screen.findByText("Members")).toBeInTheDocument();
    expect(screen.getByText(team.members.join(", "))).toBeInTheDocument();
    expect(screen.getByText(team.device_number)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Delete" }));

    await waitFor(() => expect(deleted).toHaveBeenCalledTimes(1));
  });

  it("opens the update dialog from a team row", async () => {
    const team = inactiveHunt.teams[0];

    testServer.use(
      graphql.query(GetHuntDocument, () =>
        HttpResponse.json({
          data: { hunt: { ...inactiveHunt, teams: [team] } },
        })
      )
    );

    await renderWrapper(<TeamsTable />);

    const rowText = await screen.findByText(team.members.join(", "));
    const row = rowText.closest("tr");
    expect(row).not.toBeNull();

    fireEvent.click(
      within(row as HTMLElement).getByRole("button", { name: "Edit" })
    );

    expect(
      await screen.findByRole("dialog", { name: /update team/i })
    ).toBeInTheDocument();
  });
});
