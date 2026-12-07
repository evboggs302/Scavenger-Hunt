import { useMemo } from "react";
import { useQuery } from "@apollo/client/react";
import { GetResultsDocument } from "@generated/graphql";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";
import { buildResultsFilters } from "./buildResultsFilters";
import { useFiltersFormValues } from "./useFiltersFormValues";

export const useGetFilteredResults = () => {
  const { hunt } = useHuntFragment();
  const { clueFilter, teamFilter } = useFiltersFormValues();
  const huntId = hunt?._id || "";
  const filters = useMemo(
    () => buildResultsFilters(clueFilter, teamFilter),
    [clueFilter, teamFilter]
  );

  return useQuery(GetResultsDocument, {
    skip: huntId.length === 0,
    // Filtered results share the Hunt id with the rest of the dashboard.
    // Skip the cache so a team/clue filter cannot replace that hunt's teams.
    fetchPolicy: "no-cache",
    variables: {
      huntId,
      filters,
    },
  });
};
