import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWrapper } from "@test/renderWrapper";
import { AppNavbar } from "./AppNavbar";

describe("AppNavbar", () => {
  it("opens and closes the mobile drawer", async () => {
    const user = userEvent.setup();
    await renderWrapper(<AppNavbar />);

    expect(
      screen.queryByRole("button", { name: "Logout" })
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "menu" }));
    expect(
      await screen.findByRole("button", { name: "Logout" })
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(
        screen.queryByRole("button", { name: "Logout" })
      ).not.toBeInTheDocument();
    });
  });
});
