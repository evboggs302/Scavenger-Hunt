import { FilterSource } from "@generated/graphql";
import { buildResultsFilters } from "./buildResultsFilters";

describe("buildResultsFilters", () => {
  it("maps clue and team selections to their own filter sources", () => {
    expect(buildResultsFilters(["clue-1", " clue-2 "], ["team-1"])).toEqual([
      { source: FilterSource.Clue, value: "clue-1" },
      { source: FilterSource.Clue, value: "clue-2" },
      { source: FilterSource.Team, value: "team-1" },
    ]);
  });

  it("drops blank ids and missing selections", () => {
    expect(buildResultsFilters(["", "  "], undefined)).toEqual([]);
    expect(buildResultsFilters(null, null)).toEqual([]);
  });
});
