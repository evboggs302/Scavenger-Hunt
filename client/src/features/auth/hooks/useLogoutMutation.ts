import { useApolloClient, useMutation } from "@apollo/client/react";
import { LogoutUserDocument } from "@generated/graphql";
import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router";
import { restartWebSocket } from "@apolloClient/webSocketLink";

export const useLogoutMutation = () => {
  const navigate = useNavigate();
  const client = useApolloClient();
  const [logoutUser, result] = useMutation(LogoutUserDocument, {
    fetchPolicy: "network-only",
    onCompleted: () => {
      restartWebSocket();
      client.clearStore();
      return navigate("/");
    },
  });

  const onLogout = useCallback(async () => {
    await logoutUser();
  }, [logoutUser]);

  return useMemo(
    (): [typeof onLogout, typeof result] => [onLogout, result],
    [onLogout, result]
  );
};
