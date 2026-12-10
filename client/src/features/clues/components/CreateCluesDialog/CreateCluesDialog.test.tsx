import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { graphql, HttpResponse } from "msw";
import { CreateMultipleCluesDocument } from "@generated/graphql";
import { renderWrapper } from "@test/renderWrapper";
import { testServer } from "@test/testServer";
import { CreateCluesDialog } from "./CreateCluesDialog";

describe("CreateCluesDialog", () => {
  const handleClose = vi.fn();

  afterEach(() => {
    handleClose.mockReset();
  });

  it("shows a validation error and keeps create disabled until the description is valid", async () => {
    await renderWrapper(<CreateCluesDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /create clue/i });
    const description = within(dialog).getByTestId("create-description-0");

    fireEvent.blur(description);

    expect(
      await within(dialog).findByText("A minimum of 3 characters is required.")
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("button", { name: "Create" })
    ).toBeDisabled();
  });

  it("creates a clue and closes", async () => {
    await renderWrapper(<CreateCluesDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /create clue/i });
    const description = within(dialog).getByTestId("create-description-0");

    fireEvent.input(description, {
      target: { value: "Who was the first President?" },
    });
    fireEvent.blur(description);

    const create = within(dialog).getByRole("button", { name: "Create" });
    await waitFor(() => expect(create).toBeEnabled());
    fireEvent.click(create);

    await waitFor(() => expect(handleClose).toHaveBeenCalledTimes(1));
  });

  it("shows a mutation error and stays open", async () => {
    testServer.use(
      graphql.mutation(CreateMultipleCluesDocument, () =>
        HttpResponse.json({
          errors: [{ message: "Unable to create clues" }],
        })
      )
    );

    await renderWrapper(<CreateCluesDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /create clue/i });
    const description = within(dialog).getByTestId("create-description-0");

    fireEvent.input(description, {
      target: { value: "Who was the first President?" },
    });
    fireEvent.blur(description);

    const create = within(dialog).getByRole("button", { name: "Create" });
    await waitFor(() => expect(create).toBeEnabled());
    fireEvent.click(create);

    expect(
      await within(dialog).findByText(/Unable to create clues/)
    ).toBeInTheDocument();
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("cancels without creating", async () => {
    await renderWrapper(<CreateCluesDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /create clue/i });
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
