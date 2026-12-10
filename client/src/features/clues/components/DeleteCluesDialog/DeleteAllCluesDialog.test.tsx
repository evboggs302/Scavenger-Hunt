import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { graphql, HttpResponse } from "msw";
import { DeleteAllCluesByHuntIdDocument } from "@generated/graphql";
import { renderWrapper } from "@test/renderWrapper";
import { testServer } from "@test/testServer";
import { DeleteAllCluesDialog } from "./DeleteAllCluesDialog";

describe("DeleteAllCluesDialog", () => {
  const handleClose = vi.fn();

  afterEach(() => {
    handleClose.mockReset();
  });

  it("cancels without deleting", async () => {
    await renderWrapper(<DeleteAllCluesDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /delete clues/i });
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("deletes every clue and closes", async () => {
    const deleted = vi.fn();
    testServer.use(
      graphql.mutation(DeleteAllCluesByHuntIdDocument, () => {
        deleted();
        return HttpResponse.json({ data: { wasDeleted: true } });
      })
    );

    await renderWrapper(<DeleteAllCluesDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /delete clues/i });
    fireEvent.click(within(dialog).getByRole("button", { name: "Delete" }));

    await waitFor(() => {
      expect(deleted).toHaveBeenCalledTimes(1);
      expect(handleClose).toHaveBeenCalledTimes(1);
    });
  });

  it("shows a mutation error and stays open", async () => {
    testServer.use(
      graphql.mutation(DeleteAllCluesByHuntIdDocument, () =>
        HttpResponse.json({
          errors: [{ message: "Unable to delete clues" }],
        })
      )
    );

    await renderWrapper(<DeleteAllCluesDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /delete clues/i });
    fireEvent.click(within(dialog).getByRole("button", { name: "Delete" }));

    expect(
      await within(dialog).findByText(/Unable to delete clues/)
    ).toBeInTheDocument();
    expect(handleClose).not.toHaveBeenCalled();
  });
});
