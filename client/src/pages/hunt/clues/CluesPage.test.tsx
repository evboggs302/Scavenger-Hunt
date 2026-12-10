import type { ReactNode } from "react";
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { graphql, HttpResponse } from "msw";
import {
  DeleteClueByIdDocument,
  GetHuntDocument,
  GetOrderedCluesDocument,
  UpdateClueOrderDocument,
} from "@generated/graphql";
import { mockHunt } from "@msw/utils/mockHunts";
import { renderWrapper } from "@test/renderWrapper";
import { testServer } from "@test/testServer";
import { CluesPage } from "./CluesPage";
import { DndContext } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { ClueCard } from "@features/clues/components/ClueCard";

vi.mock("react-virtuoso", () => ({
  VirtuosoGrid: ({
    data,
    itemContent,
  }: {
    data: Array<{ _id: string }>;
    itemContent: (index: number, item: { _id: string }) => ReactNode;
  }) => (
    <div data-testid="virtuoso-item-list">
      {data.map((item, index) => (
        <div key={item._id}>{itemContent(index, item)}</div>
      ))}
    </div>
  ),
}));

const inactiveHunt = {
  ...mockHunt,
  is_active: false,
};

describe("CluesPage", () => {
  it("shows a loading indicator while clues are loading", async () => {
    let release = () => {};
    const pending = new Promise<void>((resolve) => {
      release = resolve;
    });

    testServer.use(
      graphql.query(GetOrderedCluesDocument, async () => {
        await pending;
        return HttpResponse.json({ data: { clues: [] } });
      })
    );

    await renderWrapper(<CluesPage />);

    expect(screen.getByTestId("circular-loading")).toBeInTheDocument();
    release();
  });

  it("shows the empty placeholder when the hunt has no clues", async () => {
    testServer.use(
      graphql.query(GetHuntDocument, () =>
        HttpResponse.json({ data: { hunt: inactiveHunt } })
      ),
      graphql.query(GetOrderedCluesDocument, () =>
        HttpResponse.json({ data: { clues: [] } })
      )
    );

    await renderWrapper(<CluesPage />);

    expect(
      await screen.findByTestId("empty-clues-table-placeholder")
    ).toHaveTextContent("No data to display.");
    expect(screen.queryByTestId("clue-card")).not.toBeInTheDocument();
  });

  it("renders sortable clue cards and deletes one", async () => {
    const deleted = vi.fn();
    testServer.use(
      graphql.query(GetHuntDocument, () =>
        HttpResponse.json({ data: { hunt: inactiveHunt } })
      ),
      graphql.query(GetOrderedCluesDocument, () =>
        HttpResponse.json({
          data: { clues: inactiveHunt.clues.slice(0, 2) },
        })
      ),
      graphql.mutation(DeleteClueByIdDocument, () => {
        deleted();
        return HttpResponse.json({ data: { wasDeleted: true } });
      }),
      graphql.mutation(UpdateClueOrderDocument, () =>
        HttpResponse.json({
          data: { updateClueOrder: inactiveHunt.clues.slice(0, 2) },
        })
      )
    );

    await renderWrapper(<CluesPage />);

    const cards = await screen.findAllByTestId("clue-card");
    expect(cards).toHaveLength(2);
    expect(cards[0]).toHaveAttribute("aria-roledescription", "sortable");

    fireEvent.click(within(cards[0]).getByRole("button", { name: "Delete" }));

    await waitFor(() => expect(deleted).toHaveBeenCalledTimes(1));
  });

  it("opens the edit dialog from a clue card", async () => {
    testServer.use(
      graphql.query(GetHuntDocument, () =>
        HttpResponse.json({ data: { hunt: inactiveHunt } })
      ),
      graphql.query(GetOrderedCluesDocument, () =>
        HttpResponse.json({
          data: { clues: inactiveHunt.clues.slice(0, 1) },
        })
      )
    );

    await renderWrapper(<CluesPage />);

    const card = await screen.findByTestId("clue-card");
    fireEvent.click(within(card).getByRole("button", { name: "Edit" }));

    expect(
      await screen.findByRole("dialog", { name: /update clue/i })
    ).toBeInTheDocument();
  });
});

describe("ClueCard drag handle", () => {
  it("marks an inactive-hunt clue as sortable", async () => {
    testServer.use(
      graphql.query(GetHuntDocument, () =>
        HttpResponse.json({ data: { hunt: inactiveHunt } })
      )
    );

    const clue = inactiveHunt.clues[0];

    await renderWrapper(
      <DndContext>
        <SortableContext items={[clue._id]}>
          <ClueCard clue={clue} />
        </SortableContext>
      </DndContext>
    );

    const card = await screen.findByTestId("clue-card");
    expect(card).toHaveAttribute("aria-roledescription", "sortable");
    expect(screen.getByTestId("clue-card-draggable")).toBeInTheDocument();
    expect(within(card).getByRole("button", { name: "Edit" })).toBeEnabled();
  });
});
