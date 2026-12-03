import { FilterSource, type ResultsFilters } from "@generated/graphql";
import { createBsonObjectId } from "@utils/transforms/createBsonObjectId";
import { Types } from "mongoose";

const OBJECT_ID = /^[a-fA-F0-9]{24}$/;

export const isObjectIdString = (value: string) => OBJECT_ID.test(value);

export const normalizeFilters = (
  filters?: readonly ResultsFilters[] | null
): ResultsFilters[] =>
  (filters ?? []).filter(
    (filter) =>
      !!filter &&
      typeof filter.value === "string" &&
      (filter.source === FilterSource.Clue ||
        filter.source === FilterSource.Team)
  );

export const objectIdConstraint = (
  filters: readonly ResultsFilters[] | null | undefined,
  source: FilterSource
): { active: boolean; ids: Types.ObjectId[] } => {
  const requested = normalizeFilters(filters).filter(
    (filter) => filter.source === source
  );

  return {
    active: requested.length > 0,
    ids: requested
      .map((filter) => filter.value)
      .filter(isObjectIdString)
      .map((id) => createBsonObjectId(id)),
  };
};

export const scopeCacheKey = ({
  huntId,
  filters,
}: {
  huntId: string;
  filters?: readonly ResultsFilters[] | null;
}) => {
  const normalized = normalizeFilters(filters)
    .map((filter) => `${filter.source}:${filter.value}`)
    .sort()
    .join(",");

  return `${huntId}|${normalized}`;
};
