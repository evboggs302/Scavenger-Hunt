import { FetchDefaultPaymentMethodDocument } from "@generated/graphql";
import { useQuery } from "@apollo/client/react";

export const useFetchPaymentMethod = () => {
  return useQuery(FetchDefaultPaymentMethodDocument);
};
