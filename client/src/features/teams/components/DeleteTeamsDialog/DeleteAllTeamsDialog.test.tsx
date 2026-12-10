import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { graphql, HttpResponse } from "msw";
import { DeleteAllTeamsByHuntIdDocument } from "@generated/graphql";
import { renderWrapper } from "@test/renderWrapper";
import { testServer } from "@test/testServer";
import { DeleteAllTeamsDialog } from "./DeleteAllTeamsDialog";

describe("DeleteAllTeamsDialog", () => {
  const handleClose = vi.fn();

  afterEach(() => {
    handleClose.mockReset();
  });

  it("cancels without deleting", async () => {
    await renderWrapper(<DeleteAllTeamsDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /delete teams/i });
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("deletes every team and closes", async () => {
    const deleted = vi.fn();
    testServer.use(
      graphql.mutation(DeleteAllTeamsByHuntIdDocument, () => {
        deleted();
        return HttpResponse.json({ data: { wasDeleted: true } });
      })
    );

    await renderWrapper(<DeleteAllTeamsDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /delete teams/i });
    fireEvent.click(within(dialog).getByRole("button", { name: "Delete" }));

    await waitFor(() => {
      expect(deleted).toHaveBeenCalledTimes(1);
      expect(handleClose).toHaveBeenCalledTimes(1);
    });
  });

  it("shows a mutation error and stays open", async () => {
    testServer.use(
      graphql.mutation(DeleteAllTeamsByHuntIdDocument, () =>
        HttpResponse.json({
          errors: [{ message: "Unable to delete teams" }],
        })
      )
    );

    await renderWrapper(<DeleteAllTeamsDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /delete teams/i });
    fireEvent.click(within(dialog).getByRole("button", { name: "Delete" }));

    expect(
      await within(dialog).findByText(/Unable to delete teams/)
    ).toBeInTheDocument();
    expect(handleClose).not.toHaveBeenCalled();
  });
});
