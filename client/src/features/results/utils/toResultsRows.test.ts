import { toResultsRows } from "./toResultsRows";

describe("toResultsRows", () => {
  it("returns no rows when the hunt is missing", () => {
    expect(toResultsRows(null)).toEqual([]);
    expect(toResultsRows(undefined)).toEqual([]);
  });

  it("lists the hunt, then teams, then clues", () => {
    const rows = toResultsRows({
      _id: "hunt-1",
      name: "Downtown",
      analytics: {
        total_responses: 10,
        rejection_ratio: 2,
        avg_response_time: 90,
      },
      teams: [
        null,
        {
          _id: "team-1",
          members: ["Ada", ""],
          analytics: {
            total_responses: 4,
            rejection_ratio: 2,
            avg_response_time: 60,
          },
        },
        { _id: "team-2", members: [] },
      ],
      clues: [
        {
          _id: "clue-1",
          order_number: 1,
          description: "Find the mural",
          analytics: {
            total_responses: 6,
            rejection_ratio: 3,
            avg_response_time: 45,
          },
        },
      ],
    });

    expect(
      rows.map((row) => [row.scope, row.name, row.totalResponses])
    ).toEqual([
      ["Hunt", "Downtown", 10],
      ["Team", "Ada", 4],
      ["Team", "Unnamed team", 0],
      ["Clue", "1. Find the mural", 6],
    ]);
    expect(rows[0]).toMatchObject({
      rejectionRatio: 2,
      avgResponseTime: 90,
    });
  });

  it("keeps only the selected teams and clues", () => {
    const hunt = {
      _id: "hunt-1",
      name: "Downtown",
      teams: [
        { _id: "team-1", members: ["Ada"] },
        { _id: "team-2", members: ["Grace"] },
      ],
      clues: [
        { _id: "clue-1", order_number: 1, description: "Mural" },
        { _id: "clue-2", order_number: 2, description: "Bridge" },
      ],
    };

    expect(
      toResultsRows(hunt, { teamIds: ["team-2"], clueIds: ["clue-1"] }).map(
        (row) => row.name
      )
    ).toEqual(["Downtown", "Grace", "1. Mural"]);
  });

  it("shows every team and clue when the filters are empty", () => {
    const hunt = {
      _id: "hunt-1",
      name: "Downtown",
      teams: [
        { _id: "team-1", members: ["Ada"] },
        { _id: "team-2", members: ["Grace"] },
      ],
      clues: [{ _id: "clue-1", order_number: 1, description: "Mural" }],
    };

    expect(
      toResultsRows(hunt, { teamIds: [], clueIds: ["  "] }).map(
        (row) => row.scope
      )
    ).toEqual(["Hunt", "Team", "Team", "Clue"]);
  });
});
