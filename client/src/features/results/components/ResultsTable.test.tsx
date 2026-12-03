import { screen, waitFor } from "@testing-library/react";
import { HttpResponse, graphql } from "msw";
import {
  GetResultsDocument,
  type GetResultsQueryVariables,
} from "@generated/graphql";
import { mockHunt } from "@msw/utils/mockHunts";
import { generateAnalytics } from "@msw/utils/generateAnalytics";
import { renderWrapper } from "@test/renderWrapper";
import { FormTestWrapper } from "@test/FormTestWrapper";
import { testServer } from "@test/testServer";
import { ResultsTable } from "./ResultsTable";

const resultsPayload = () => ({
  ...mockHunt,
  analytics: generateAnalytics(),
  teams: mockHunt.teams.map((team, index) => ({
    ...team,
    analytics: generateAnalytics({
      total_responses: index + 1,
      avg_response_time: 60,
      rejection_ratio: 2,
    }),
  })),
  clues: mockHunt.clues.map((clue) => ({
    ...clue,
    analytics: generateAnalytics({
      total_responses: 4,
      avg_response_time: 45,
      rejection_ratio: 1,
    }),
  })),
});

describe("ResultsTable", () => {
  it("renders results returned for the hunt", async () => {
    await renderWrapper(
      <FormTestWrapper formValues={{ clueFilter: [], teamFilter: [] }}>
        <ResultsTable />
      </FormTestWrapper>
    );

    await waitFor(() => {
      expect(screen.getByText("Avg response time")).toBeInTheDocument();
    });
    expect(
      screen.queryByTestId("table-empty-placeholder")
    ).not.toBeInTheDocument();
    expect(screen.getByText("Rejection ratio")).toBeInTheDocument();
  });

  it("shows the empty placeholder when the hunt has no result rows", async () => {
    testServer.use(
      graphql.query(GetResultsDocument, () => {
        return HttpResponse.json({
          data: {
            results: {
              ...resultsPayload(),
              _id: "",
            },
          },
        });
      })
    );

    await renderWrapper(
      <FormTestWrapper formValues={{ clueFilter: [], teamFilter: [] }}>
        <ResultsTable />
      </FormTestWrapper>
    );

    await waitFor(() => {
      expect(screen.getByTestId("table-empty-placeholder")).toHaveTextContent(
        "No results to display yet."
      );
    });
  });

  it("sends clue and team filters on the results query", async () => {
    let received: GetResultsQueryVariables | undefined;

    testServer.use(
      graphql.query(GetResultsDocument, ({ variables }) => {
        received = variables;
        return HttpResponse.json({
          data: {
            results: resultsPayload(),
          },
        });
      })
    );

    await renderWrapper(
      <FormTestWrapper
        formValues={{ clueFilter: ["clue-1"], teamFilter: ["team-1"] }}
      >
        <ResultsTable />
      </FormTestWrapper>
    );

    await waitFor(() => {
      expect(received?.filters).toEqual([
        { source: "CLUE", value: "clue-1" },
        { source: "TEAM", value: "team-1" },
      ]);
    });
    expect(received?.huntId).toBe("mock-hunt-id");
  });

  it("hides teams and clues that are not selected", async () => {
    testServer.use(
      graphql.query(GetResultsDocument, () => {
        return HttpResponse.json({
          data: {
            results: resultsPayload(),
          },
        });
      })
    );

    const [selectedTeam, otherTeam] = mockHunt.teams;
    const [selectedClue, otherClue] = mockHunt.clues;

    await renderWrapper(
      <FormTestWrapper
        formValues={{
          clueFilter: [selectedClue._id],
          teamFilter: [selectedTeam._id],
        }}
      >
        <ResultsTable />
      </FormTestWrapper>
    );

    // Virtuoso does not paint row text in jsdom. Three rows (hunt, one team,
    // one clue) is 3 * 64 + 57 = 249px; the unfiltered table is capped at 697px.
    await waitFor(() => {
      expect(
        screen.getByTestId("results-table").getAttribute("style")
      ).toContain("height: 249px");
    });
    expect(selectedTeam._id).not.toBe(otherTeam._id);
    expect(selectedClue._id).not.toBe(otherClue._id);
  });

  it("shows an alert when results fail to load", async () => {
    testServer.use(
      graphql.query(GetResultsDocument, () => {
        return HttpResponse.json({
          errors: [{ message: "nope" }],
        });
      })
    );

    await renderWrapper(
      <FormTestWrapper formValues={{ clueFilter: [], teamFilter: [] }}>
        <ResultsTable />
      </FormTestWrapper>
    );

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Unable to load results."
      );
    });
  });
});
