import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { graphql, HttpResponse } from "msw";
import { UpdateTeamDocument } from "@generated/graphql";
import { renderWrapper } from "@test/renderWrapper";
import { testServer } from "@test/testServer";
import { UpdateTeamsDialog } from "./UpdateTeamDialog";

const team = {
  members: ["Ada Lovelace", "Grace Hopper"],
  device_number: "2105551234",
};

describe("UpdateTeamsDialog", () => {
  const handleClose = vi.fn();

  afterEach(() => {
    handleClose.mockReset();
  });

  it("keeps save disabled until the team changes", async () => {
    await renderWrapper(
      <UpdateTeamsDialog
        team_id="team-1"
        team={team}
        handleClose={handleClose}
      />
    );

    const dialog = await screen.findByRole("dialog", { name: /update team/i });
    expect(within(dialog).getByTestId("create-team-members-0")).toHaveValue(
      "Ada Lovelace, Grace Hopper"
    );
    expect(within(dialog).getByRole("button", { name: "Save" })).toBeDisabled();
  });

  it("shows a phone validation error", async () => {
    await renderWrapper(
      <UpdateTeamsDialog
        team_id="team-1"
        team={team}
        handleClose={handleClose}
      />
    );

    const dialog = await screen.findByRole("dialog", { name: /update team/i });
    const phone = within(dialog).getByTestId("create-team-device-number-0");

    fireEvent.input(phone, { target: { value: "nope" } });
    fireEvent.blur(phone);

    expect(
      await within(dialog).findByText("Invalid U.S. phone number.")
    ).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Save" })).toBeDisabled();
  });

  it("saves the updated team and closes", async () => {
    testServer.use(
      graphql.mutation(UpdateTeamDocument, () =>
        HttpResponse.json({
          data: {
            team: {
              __typename: "Team",
              _id: "team-1",
              hunt_id: "mock-hunt-id",
              recall_sent: false,
              last_clue_sent: 1,
              members: ["Ada Lovelace", "Grace Hopper", "Katherine Johnson"],
              device_number: "2105551234",
            },
          },
        })
      )
    );

    await renderWrapper(
      <UpdateTeamsDialog
        team_id="team-1"
        team={team}
        handleClose={handleClose}
      />
    );

    const dialog = await screen.findByRole("dialog", { name: /update team/i });
    const members = within(dialog).getByTestId("create-team-members-0");

    fireEvent.input(members, {
      target: { value: "Ada Lovelace, Grace Hopper, Katherine Johnson" },
    });
    fireEvent.blur(members);

    const save = within(dialog).getByRole("button", { name: "Save" });
    await waitFor(() => expect(save).toBeEnabled());
    fireEvent.click(save);

    await waitFor(() => expect(handleClose).toHaveBeenCalledTimes(1));
  });
});
