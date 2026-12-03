import { render, screen } from "@testing-library/react";
import Tabs from "@mui/material/Tabs";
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

describe("ResultsTab", () => {
  it("disables the tab before the hunt starts when nothing has been submitted", () => {
    mockHunt();
    mockCount(0);

    render(
      <Tabs value="results">
        <ResultsTab value="results" />
      </Tabs>
    );

    expect(screen.getByRole("tab", { name: "Results" })).toBeDisabled();
  });

  it("keeps the tab enabled once responses exist", () => {
    mockHunt();
    mockCount(4);

    render(
      <Tabs value="results">
        <ResultsTab value="results" />
      </Tabs>
    );

    expect(screen.getByRole("tab", { name: "Results" })).toBeEnabled();
  });
});
