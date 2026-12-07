import { useState } from "react";
import type { ErrorLike } from "@apollo/client";
import { useSubscription } from "@apollo/client/react";
import {
  type ResponsePayload,
  ResponseReceivedDocument,
  type ResponseReceivedSubscription,
} from "@generated/graphql";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";

type UseResponsesSubscriptionReturn = {
  accumulatedData: ResponsePayload[];
  error?: ErrorLike;
  loading: boolean;
};

export const useResponsesSubscription = (): UseResponsesSubscriptionReturn => {
  const { hunt } = useHuntFragment();
  const [accumulatedData, setAccumulatedData] = useState<
    ResponseReceivedSubscription["responseReceived"][]
  >([]);

  const { error, loading } = useSubscription(ResponseReceivedDocument, {
    variables: {
      hunt_id: hunt._id || "",
    },
    onData({ data: { data } }) {
      console.log("useSubscription data: ", data);
      setAccumulatedData((prev) => [...prev, data?.responseReceived]);
    },
  });

  return {
    accumulatedData: accumulatedData.filter((res) => !!res),
    error,
    loading,
  };
};
