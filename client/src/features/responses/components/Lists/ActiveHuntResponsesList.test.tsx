import { render, screen } from "@testing-library/react";
import { AppMantineProviders } from "@lib/context/AppMantineProviders";
import { useResponsesSubscription } from "../../hooks/useResponsesSubscription";
import { ActiveHuntResponsesList } from "./ActiveHuntResponsesList";

vi.mock("../../hooks/useResponsesSubscription", () => ({
  useResponsesSubscription: vi.fn(),
}));

describe("ActiveHuntResponsesList", () => {
  it("mounts the virtualized list when the subscription is healthy", () => {
    vi.mocked(useResponsesSubscription).mockReturnValue({
      accumulatedData: [],
      loading: false,
      error: undefined,
    });

    render(
      <AppMantineProviders>
        <ActiveHuntResponsesList />
      </AppMantineProviders>
    );

    expect(screen.getByTestId("active-responses-list")).toBeInTheDocument();
  });

  it("renders nothing when the subscription fails", () => {
    vi.mocked(useResponsesSubscription).mockReturnValue({
      accumulatedData: [],
      loading: false,
      error: { message: "nope", name: "Error" },
    });

    render(
      <AppMantineProviders>
        <ActiveHuntResponsesList />
      </AppMantineProviders>
    );

    expect(
      screen.queryByTestId("active-responses-list")
    ).not.toBeInTheDocument();
  });
});
