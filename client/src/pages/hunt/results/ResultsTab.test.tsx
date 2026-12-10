import type { ComponentProps } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { AppMantineProviders } from "@lib/context/AppMantineProviders";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";
import { useResponseCount } from "@features/responses/hooks/useResponseCount";
import { ResultsTab } from "./ResultsTab";

vi.mock("@lib/hooks/useHuntFragment", () => ({
  useHuntFragment: vi.fn(),
}));

vi.mock("@features/responses/hooks/useResponseCount", () => ({
  useResponseCount: vi.fn(),
}));

const mockHunt = (
  overrides: { is_active?: boolean; marked_complete?: boolean } = {}
) => {
  vi.mocked(useHuntFragment).mockReturnValue({
    complete: true,
    hunt: {
      is_active: false,
      marked_complete: false,
      ...overrides,
    },
  } as ReturnType<typeof useHuntFragment>);
};

const mockCount = (count: number) => {
  vi.mocked(useResponseCount).mockReturnValue({
    count,
    loading: false,
    error: undefined,
  });
};

const renderTab = (props: Partial<ComponentProps<typeof ResultsTab>> = {}) =>
  render(
    <AppMantineProviders>
      <ResultsTab value="results" {...props} />
    </AppMantineProviders>
  );

describe("ResultsTab", () => {
  it("disables the tab before the hunt starts when nothing has been submitted", () => {
    mockHunt();
    mockCount(0);

    renderTab();

    expect(screen.getByRole("tab", { name: "Results" })).toBeDisabled();
  });

  it("keeps the tab enabled once responses exist", () => {
    mockHunt();
    mockCount(4);

    renderTab();

    expect(screen.getByRole("tab", { name: "Results" })).toBeEnabled();
  });

  it("reports the results value when the tab is clicked", () => {
    mockHunt();
    mockCount(4);
    const onChange = vi.fn();

    renderTab({ onChange });

    fireEvent.click(screen.getByRole("tab", { name: "Results" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), "results");
  });
});
