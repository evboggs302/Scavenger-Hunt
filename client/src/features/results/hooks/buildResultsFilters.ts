import { FilterSource, type ResultsFilters } from "@generated/graphql";

const cleanIds = (ids?: readonly string[] | null) =>
  (ids ?? []).map((id) => id.trim()).filter((id) => id.length > 0);

export const buildResultsFilters = (
  clueFilter?: readonly string[] | null,
  teamFilter?: readonly string[] | null
): ResultsFilters[] => [
  ...cleanIds(clueFilter).map((value) => ({
    source: FilterSource.Clue,
    value,
  })),
  ...cleanIds(teamFilter).map((value) => ({
    source: FilterSource.Team,
    value,
  })),
];
