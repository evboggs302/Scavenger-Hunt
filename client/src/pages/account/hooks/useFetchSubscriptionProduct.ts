import { useQuery } from "@apollo/client/react";
import { FetchSubscriptionProductDocument } from "@generated/graphql";

export const useFetchSubscriptionProduct = () => {
  return useQuery(FetchSubscriptionProductDocument, {
    fetchPolicy: "network-only",
    pollInterval: 120_000,
  });
};
