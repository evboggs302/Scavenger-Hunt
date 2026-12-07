import {
  createContext,
  type PropsWithChildren,
  useContext,
  useEffect,
} from "react";
import {
  GetUserFromTokenDocument,
  type GetUserFromTokenQuery,
  type GetUserFromTokenQueryVariables,
} from "@generated/graphql";
import { useQuery } from "@apollo/client/react";
import { useNavigate } from "react-router";

export type UserContextValue = useQuery.Result<
  GetUserFromTokenQuery,
  GetUserFromTokenQueryVariables,
  "complete" | "streaming" | "empty"
>;

export const UserContext = createContext<UserContextValue | undefined>(
  undefined
);

export const UserQryContextProvider = ({ children }: PropsWithChildren) => {
  const navigate = useNavigate();

  const result = useQuery(GetUserFromTokenDocument, {
    pollInterval: 30_000,
  });

  useEffect(() => {
    if (result.error) {
      navigate("/login", { replace: true });
    }
  }, [navigate, result.error]);

  return <UserContext.Provider value={result}>{children}</UserContext.Provider>;
};

export const useUserContext = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error(
      "useUserContext must be used within a UserQryContextProvider"
    );
  }

  return context;
};
