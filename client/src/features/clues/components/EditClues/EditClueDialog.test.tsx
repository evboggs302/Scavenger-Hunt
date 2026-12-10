import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { graphql, HttpResponse } from "msw";
import { UpdateClueDescriptionDocument } from "@generated/graphql";
import { renderWrapper } from "@test/renderWrapper";
import { testServer } from "@test/testServer";
import { EditClueDialog } from "./EditClueDialog";

const original = "Who built the first clock?";

describe("EditClueDialog", () => {
  const handleClose = vi.fn();

  afterEach(() => {
    handleClose.mockReset();
  });

  it("keeps save disabled until the description changes and is valid", async () => {
    await renderWrapper(
      <EditClueDialog
        clue_id="clue-1"
        description={original}
        handleClose={handleClose}
      />
    );

    const dialog = await screen.findByRole("dialog", { name: /update clue/i });
    const description = within(dialog).getByTestId("update-clue-description");
    const save = within(dialog).getByRole("button", { name: "Save" });

    expect(description).toHaveValue(original);
    expect(save).toBeDisabled();

    fireEvent.input(description, { target: { value: "No" } });
    fireEvent.blur(description);

    expect(
      await within(dialog).findByText("A minimum of 3 characters is required.")
    ).toBeInTheDocument();
    expect(save).toBeDisabled();
  });

  it("saves a new description and closes", async () => {
    testServer.use(
      graphql.mutation(UpdateClueDescriptionDocument, () =>
        HttpResponse.json({
          data: {
            updatedClue: {
              __typename: "CluePayload",
              _id: "clue-1",
              hunt_id: "mock-hunt-id",
              order_number: 1,
              description: "A longer replacement clue",
            },
          },
        })
      )
    );

    await renderWrapper(
      <EditClueDialog
        clue_id="clue-1"
        description={original}
        handleClose={handleClose}
      />
    );

    const dialog = await screen.findByRole("dialog", { name: /update clue/i });
    const description = within(dialog).getByTestId("update-clue-description");

    fireEvent.input(description, {
      target: { value: "A longer replacement clue" },
    });
    fireEvent.blur(description);

    const save = within(dialog).getByRole("button", { name: "Save" });
    await waitFor(() => expect(save).toBeEnabled());
    fireEvent.click(save);

    await waitFor(() => expect(handleClose).toHaveBeenCalledTimes(1));
  });

  it("resets the description back to the original value", async () => {
    await renderWrapper(
      <EditClueDialog
        clue_id="clue-1"
        description={original}
        handleClose={handleClose}
      />
    );

    const dialog = await screen.findByRole("dialog", { name: /update clue/i });
    const description = within(dialog).getByTestId("update-clue-description");

    fireEvent.input(description, {
      target: { value: "A longer replacement clue" },
    });
    fireEvent.click(within(dialog).getByRole("button", { name: "Reset" }));

    expect(description).toHaveValue(original);
    expect(handleClose).not.toHaveBeenCalled();
  });
});
