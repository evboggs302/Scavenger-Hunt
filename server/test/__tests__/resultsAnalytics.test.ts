import { FilterSource } from "@generated/graphql";
import {
  objectIdConstraint,
  scopeCacheKey,
} from "@resolvers/results/resultsFilters";
import {
  summarizeResults,
  type AnalyticsClue,
  type AnalyticsResponse,
} from "@resolvers/results/summarizeResults";

const CLUES: AnalyticsClue[] = [
  { id: "c1", orderNumber: 1 },
  { id: "c2", orderNumber: 2 },
  { id: "c3", orderNumber: 3 },
];

const START = Date.parse("2024-06-01T12:00:00.000Z");
const at = (seconds: number) => START + seconds * 1000;

const response = (
  overrides: Partial<AnalyticsResponse> &
    Pick<AnalyticsResponse, "teamId" | "clueId" | "timeReceived">
): AnalyticsResponse => ({
  correct: false,
  ...overrides,
});

describe("objectIdConstraint", () => {
  const valid = "677c390b938d16151238f0f1";

  it("keeps only ids for the requested source", () => {
    const constraint = objectIdConstraint(
      [
        { source: FilterSource.Team, value: valid },
        { source: FilterSource.Team, value: "not-an-id" },
        { source: FilterSource.Clue, value: valid },
      ],
      FilterSource.Team
    );

    expect(constraint.active).toBe(true);
    expect(constraint.ids.map((id) => id.toString())).toEqual([valid]);
  });

  it("stays active when every requested id is invalid", () => {
    expect(
      objectIdConstraint(
        [{ source: FilterSource.Clue, value: "clue-1" }],
        FilterSource.Clue
      )
    ).toEqual({ active: true, ids: [] });
  });

  it("is inactive when that source was not filtered", () => {
    expect(objectIdConstraint([], FilterSource.Team)).toEqual({
      active: false,
      ids: [],
    });
  });
});

describe("scopeCacheKey", () => {
  it("ignores filter order", () => {
    const left = scopeCacheKey({
      huntId: "hunt",
      filters: [
        { source: FilterSource.Clue, value: "c1" },
        { source: FilterSource.Team, value: "t1" },
      ],
    });
    const right = scopeCacheKey({
      huntId: "hunt",
      filters: [
        { source: FilterSource.Team, value: "t1" },
        { source: FilterSource.Clue, value: "c1" },
      ],
    });

    expect(left).toBe(right);
  });
});

describe("summarizeResults", () => {
  it("returns zeros when nothing is stored", () => {
    expect(
      summarizeResults({
        responses: [],
        clues: CLUES,
        huntStartMs: START,
      })
    ).toEqual({
      totalResponses: 0,
      rejectionRatio: 0,
      avgResponseTimeSeconds: 0,
    });
  });

  it("counts every matching response and ignores blank or invalid rows", () => {
    const summary = summarizeResults({
      responses: [
        response({ teamId: "a", clueId: "c1", timeReceived: at(10) }),
        response({ teamId: "b", clueId: "c1", timeReceived: at(12) }),
        response({ teamId: "", clueId: "c1", timeReceived: at(12) }),
        response({
          teamId: "a",
          clueId: "c1",
          timeReceived: Number.NaN,
        }),
      ],
      clues: CLUES,
      huntStartMs: START,
    });

    expect(summary.totalResponses).toBe(2);
  });

  it("limits totals to the requested teams and clues", () => {
    const summary = summarizeResults({
      responses: [
        response({ teamId: "a", clueId: "c1", timeReceived: at(10) }),
        response({ teamId: "a", clueId: "c2", timeReceived: at(20) }),
        response({ teamId: "b", clueId: "c1", timeReceived: at(15) }),
      ],
      clues: CLUES,
      huntStartMs: START,
      teamIds: ["a"],
      clueIds: ["c1"],
    });

    expect(summary.totalResponses).toBe(1);
  });

  it("treats an empty id list as matching nothing", () => {
    const summary = summarizeResults({
      responses: [
        response({ teamId: "a", clueId: "c1", timeReceived: at(10) }),
      ],
      clues: CLUES,
      huntStartMs: START,
      teamIds: [],
    });

    expect(summary.totalResponses).toBe(0);
  });

  it("averages submissions until the first correct response", () => {
    const summary = summarizeResults({
      responses: [
        response({ teamId: "a", clueId: "c1", timeReceived: at(5) }),
        response({
          teamId: "a",
          clueId: "c1",
          timeReceived: at(6),
          correct: true,
        }),
        response({ teamId: "a", clueId: "c1", timeReceived: at(7) }),
        response({ teamId: "b", clueId: "c1", timeReceived: at(8) }),
        response({ teamId: "b", clueId: "c1", timeReceived: at(9) }),
      ],
      clues: CLUES,
      huntStartMs: START,
    });

    // Team A took 2 attempts. Team B never solved the clue, so it is excluded.
    expect(summary.rejectionRatio).toBe(2);
    expect(summary.totalResponses).toBe(5);
  });

  it("rounds the rejection ratio to the nearest integer", () => {
    const summary = summarizeResults({
      responses: [
        response({
          teamId: "a",
          clueId: "c1",
          timeReceived: at(1),
          correct: true,
        }),
        response({ teamId: "b", clueId: "c1", timeReceived: at(1) }),
        response({
          teamId: "b",
          clueId: "c1",
          timeReceived: at(2),
          correct: true,
        }),
      ],
      clues: CLUES,
      huntStartMs: START,
    });

    expect(summary.rejectionRatio).toBe(2);
  });

  it("measures clue 1 from hunt start to the next submission", () => {
    const summary = summarizeResults({
      responses: [
        response({ teamId: "a", clueId: "c1", timeReceived: at(10) }),
        response({
          teamId: "a",
          clueId: "c1",
          timeReceived: at(40),
          correct: true,
        }),
        response({ teamId: "b", clueId: "c1", timeReceived: at(30) }),
      ],
      clues: CLUES,
      huntStartMs: START,
    });

    expect(summary.avgResponseTimeSeconds).toBe(20);
  });

  it("measures later clues from the previous correct response", () => {
    const summary = summarizeResults({
      responses: [
        response({
          teamId: "a",
          clueId: "c1",
          timeReceived: at(10),
          correct: true,
        }),
        response({ teamId: "a", clueId: "c2", timeReceived: at(5) }),
        response({ teamId: "a", clueId: "c2", timeReceived: at(25) }),
      ],
      clues: CLUES,
      huntStartMs: START,
      clueIds: ["c2"],
    });

    expect(summary.totalResponses).toBe(2);
    // The submission before the clue was sent is ignored. 25s - 10s = 15s.
    expect(summary.avgResponseTimeSeconds).toBe(15);
  });

  it("keeps the previous clue's correct response when that clue is filtered out", () => {
    const summary = summarizeResults({
      responses: [
        response({
          teamId: "a",
          clueId: "c1",
          timeReceived: at(10),
          correct: true,
        }),
        response({ teamId: "a", clueId: "c2", timeReceived: at(16) }),
      ],
      clues: CLUES,
      huntStartMs: START,
      clueIds: ["c2"],
    });

    expect(summary.totalResponses).toBe(1);
    expect(summary.avgResponseTimeSeconds).toBe(6);
  });

  it("skips pairs that have no derivable send time", () => {
    const summary = summarizeResults({
      responses: [
        response({ teamId: "a", clueId: "c1", timeReceived: at(10) }),
        response({ teamId: "a", clueId: "c2", timeReceived: at(20) }),
      ],
      clues: CLUES,
      huntStartMs: null,
    });

    expect(summary.totalResponses).toBe(2);
    expect(summary.avgResponseTimeSeconds).toBe(0);
  });

  it("rounds sub-second averages and clamps extreme gaps to a GraphQL int", () => {
    const fast = summarizeResults({
      responses: [
        response({ teamId: "a", clueId: "c1", timeReceived: at(0.4) }),
      ],
      clues: CLUES,
      huntStartMs: START,
    });
    expect(fast.avgResponseTimeSeconds).toBe(0);

    const slow = summarizeResults({
      responses: [
        response({
          teamId: "a",
          clueId: "c1",
          timeReceived: START + 100 * 365.25 * 24 * 60 * 60 * 1000,
        }),
      ],
      clues: CLUES,
      huntStartMs: START,
    });
    expect(slow.avgResponseTimeSeconds).toBe(2_147_483_647);
  });
});
