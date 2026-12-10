import { fireEvent, render, screen } from "@testing-library/react";
import type { ResponsePayload } from "@generated/graphql";
import { AppMantineProviders } from "@lib/context/AppMantineProviders";
import { useClueContext } from "@lib/context/ClueContext";
import { useHuntContext } from "@lib/context/HuntContext";
import { ResponseCard } from "./ResponseCard";

const markCorrect = vi.fn();

vi.mock("@lib/context/HuntContext", () => ({
  useHuntContext: vi.fn(),
}));

vi.mock("@lib/context/ClueContext", () => ({
  useClueContext: vi.fn(),
}));

vi.mock("../hooks/useMarkResponseCorrectMutation", () => ({
  useMarkResponseCorrectMutation: () => [markCorrect],
}));

const response = {
  __typename: "ResponsePayload",
  _id: "resp-1",
  clue_id: "clue-1",
  team_id: "team-1",
  content: "blue door",
  correct: false,
  time_received: "2024-06-01T15:04:05.000Z",
  image: null,
} satisfies ResponsePayload;

const mockContexts = (isActive: boolean) => {
  vi.mocked(useHuntContext).mockReturnValue({
    data: {
      hunt: {
        is_active: isActive,
        teams: [{ _id: "team-1", members: ["Ada Lovelace", "Bea"] }],
      },
    },
  } as ReturnType<typeof useHuntContext>);
  vi.mocked(useClueContext).mockReturnValue({
    data: {
      clues: [{ _id: "clue-1", description: "Find the blue door" }],
    },
  } as ReturnType<typeof useClueContext>);
};

describe("ResponseCard", () => {
  beforeEach(() => {
    markCorrect.mockReset();
  });

  it("shows the response and can mark it correct while the hunt is active", () => {
    mockContexts(true);

    render(
      <AppMantineProviders>
        <ResponseCard response={response} />
      </AppMantineProviders>
    );

    expect(screen.getByText("Find the blue door")).toBeInTheDocument();
    expect(screen.getByText("Response: blue door")).toBeInTheDocument();
    expect(screen.getByText("Ada Lovelace, Bea")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send hint" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Mark correct" }));
    expect(markCorrect).toHaveBeenCalledWith("resp-1");
  });

  it("hides the mark-correct actions once the response is correct", () => {
    mockContexts(true);

    render(
      <AppMantineProviders>
        <ResponseCard response={{ ...response, correct: true }} />
      </AppMantineProviders>
    );

    expect(
      screen.queryByRole("button", { name: "Mark correct" })
    ).not.toBeInTheDocument();
  });
});
