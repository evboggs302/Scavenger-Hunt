import type { ReactNode } from "react";
import { render as rtlRender, screen } from "@testing-library/react";
import { AppMantineProviders } from "@lib/context/AppMantineProviders";
import { CircularLoading } from "./CircularLoading";

const render = (ui: ReactNode) =>
  rtlRender(ui, { wrapper: AppMantineProviders });

describe("CircularLoading", () => {
  it("renders component", () => {
    render(<CircularLoading />);
    expect(screen.getByTestId("circular-loading")).toBeInTheDocument();
  });
});
