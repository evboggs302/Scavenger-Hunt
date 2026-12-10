import type { ReactNode } from "react";
import { render as rtlRender, screen } from "@testing-library/react";
import { AppMantineProviders } from "@lib/context/AppMantineProviders";
import { TryAgainAlert } from "./TryAgainAlert";

const render = (ui: ReactNode) =>
  rtlRender(ui, { wrapper: AppMantineProviders });

describe("TryAgainAlert", () => {
  it("renders component", () => {
    render(<TryAgainAlert />);
    expect(screen.getByText("Please try again later.")).toBeInTheDocument();
  });

  it("renders component", () => {
    render(<TryAgainAlert message="Doh!" />);
    expect(
      screen.getByText("Doh! Please try again later.")
    ).toBeInTheDocument();
  });
});
