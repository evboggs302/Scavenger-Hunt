import type { ReactNode } from "react";
import {
  act,
  fireEvent,
  render as rtlRender,
  screen,
} from "@testing-library/react";
import { AppMantineProviders } from "@lib/context/AppMantineProviders";
import { DeleteCardsIconButton } from "./DeleteCardsIconButton";

const render = (ui: ReactNode) =>
  rtlRender(ui, { wrapper: AppMantineProviders });

describe("DeleteCardsIconButton", () => {
  const { findByText, getByRole } = screen;

  const mockOnClick = vi.fn();

  afterEach(() => {
    mockOnClick.mockReset();
  });

  it("should render", () => {
    render(<DeleteCardsIconButton onClick={mockOnClick} />);

    const button = getByRole("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-label", "delete-cards-icon-button");
  });

  it("should render without data", () => {
    render(<DeleteCardsIconButton onClick={mockOnClick} />);

    const button = getByRole("button");

    fireEvent.click(button);
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it("should display custom tooltip", async () => {
    const text = "custom tooltip text";
    render(<DeleteCardsIconButton onClick={mockOnClick} tooltipText={text} />);

    const button = getByRole("button");

    act(() => {
      fireEvent.mouseEnter(button);
    });

    const tooltipContent = await findByText(text);

    expect(tooltipContent).toBeInTheDocument();
    expect(mockOnClick).not.toHaveBeenCalled();
  });
});
