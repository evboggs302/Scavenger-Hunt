import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { graphql, HttpResponse } from "msw";
import { CreateMultipleTeamsDocument } from "@generated/graphql";
import { renderWrapper } from "@test/renderWrapper";
import { testServer } from "@test/testServer";
import { CreateTeamsDialog } from "./CreateTeamsDialog";

const teamResponse = {
  __typename: "Team" as const,
  _id: "team-1",
  hunt_id: "mock-hunt-id",
  recall_sent: false,
  last_clue_sent: 0,
  members: ["Ada", "Grace"],
  device_number: "2105551234",
};

const fillTeam = (dialog: HTMLElement) => {
  const members = within(dialog).getByTestId("create-team-members-0");
  const phone = within(dialog).getByTestId("create-team-device-number-0");

  fireEvent.input(members, { target: { value: "Ada, Grace" } });
  fireEvent.blur(members);
  fireEvent.input(phone, { target: { value: "2105551234" } });
  fireEvent.blur(phone);
};

describe("CreateTeamsDialog", () => {
  const handleClose = vi.fn();

  afterEach(() => {
    handleClose.mockReset();
  });

  it("shows name and phone validation errors", async () => {
    await renderWrapper(<CreateTeamsDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /create team/i });
    const members = within(dialog).getByTestId("create-team-members-0");
    const phone = within(dialog).getByTestId("create-team-device-number-0");

    fireEvent.input(members, { target: { value: "Al" } });
    fireEvent.blur(members);
    fireEvent.input(phone, { target: { value: "not-a-phone" } });
    fireEvent.blur(phone);

    expect(
      await within(dialog).findByText("Must have at least 3 characters")
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText("Invalid U.S. phone number.")
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("button", { name: "Create" })
    ).toBeDisabled();
  });

  it("creates a team and closes", async () => {
    testServer.use(
      graphql.mutation(CreateMultipleTeamsDocument, () =>
        HttpResponse.json({ data: { teams: [teamResponse] } })
      )
    );

    await renderWrapper(<CreateTeamsDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /create team/i });
    fillTeam(dialog);

    const create = within(dialog).getByRole("button", { name: "Create" });
    await waitFor(() => expect(create).toBeEnabled());
    fireEvent.click(create);

    await waitFor(() => expect(handleClose).toHaveBeenCalledTimes(1));
  });

  it("shows a mutation error and stays open", async () => {
    testServer.use(
      graphql.mutation(CreateMultipleTeamsDocument, () =>
        HttpResponse.json({
          errors: [{ message: "Unable to create teams" }],
        })
      )
    );

    await renderWrapper(<CreateTeamsDialog handleClose={handleClose} />);

    const dialog = await screen.findByRole("dialog", { name: /create team/i });
    fillTeam(dialog);

    const create = within(dialog).getByRole("button", { name: "Create" });
    await waitFor(() => expect(create).toBeEnabled());
    fireEvent.click(create);

    expect(
      await within(dialog).findByText(/Unable to create teams/)
    ).toBeInTheDocument();
    expect(handleClose).not.toHaveBeenCalled();
  });
});
