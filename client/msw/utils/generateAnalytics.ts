import { Analytics } from "@generated/graphql";

export const generateAnalytics = (
  overrides: Partial<Omit<Analytics, "__typename">> = {}
): Analytics => {
  return {
    __typename: "Analytics",
    total_responses: 12,
    avg_response_time: 135,
    rejection_ratio: 3,
    ...overrides,
  };
};
