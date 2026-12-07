import { createContext, type PropsWithChildren, useContext } from "react";
import {
  GetHuntDocument,
  type GetHuntQuery,
  type GetHuntQueryVariables,
} from "@generated/graphql";
import { useQuery } from "@apollo/client/react";
import { useParams } from "react-router";

export type HuntContextValue = useQuery.Result<
  GetHuntQuery,
  GetHuntQueryVariables,
  "complete" | "streaming" | "empty"
>;

export const HuntContext = createContext<HuntContextValue | undefined>(
  undefined
);

export const HuntQryContextProvider = ({
  children,
}: PropsWithChildren<unknown>) => {
  const { huntId } = useParams();

  const result = useQuery(GetHuntDocument, {
    fetchPolicy: "cache-and-network",
    variables: { id: huntId || "" },
  });

  return <HuntContext.Provider value={result}>{children}</HuntContext.Provider>;
};

export const useHuntContext = () => {
  const context = useContext(HuntContext);

  if (!context) {
    throw new Error(
      "useHuntContext must be used within a HuntContext provider"
    );
  }

  return context;
};
