import { HttpResponse, graphql } from "msw";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DeleteUserDocument } from "@generated/graphql";
import { renderWrapper } from "@test/renderWrapper";
import { testServer } from "@test/testServer";
import { SettingsPage } from "./SettingsPage";

vi.mock("@apolloClient/webSocketLink", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@apolloClient/webSocketLink")>();
  return {
    ...actual,
    restartWebSocket: vi.fn(),
  };
});

const deleteUserHandler = (onDelete: () => void) =>
  graphql.mutation(DeleteUserDocument, () => {
    onDelete();
    return HttpResponse.json({
      data: { deleteUser: true },
    });
  });

describe("SettingsPage", () => {
  it("confirms account deletion", async () => {
    const user = userEvent.setup();
    let deleted = false;
    testServer.use(
      deleteUserHandler(() => {
        deleted = true;
      })
    );

    await renderWrapper(<SettingsPage />);
    await user.click(screen.getByRole("button", { name: "Delete account" }));

    expect(await screen.findByTestId("delete-hunt-title")).toBeInTheDocument();
    expect(screen.getByText("THIS CANNOT BE UNDONE.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Confirm delete" }));

    await waitFor(() => {
      expect(deleted).toBe(true);
    });
    expect(screen.queryByTestId("delete-hunt-title")).not.toBeInTheDocument();
  });

  it("closes the confirmation without deleting", async () => {
    const user = userEvent.setup();
    let deleted = false;
    testServer.use(
      deleteUserHandler(() => {
        deleted = true;
      })
    );

    await renderWrapper(<SettingsPage />);
    await user.click(screen.getByRole("button", { name: "Delete account" }));
    expect(await screen.findByTestId("delete-hunt-title")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(screen.queryByTestId("delete-hunt-title")).not.toBeInTheDocument();
    expect(deleted).toBe(false);
  });
});
