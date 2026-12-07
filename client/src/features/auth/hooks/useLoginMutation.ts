import { useCallback, useMemo } from "react";
import { useMutation } from "@apollo/client/react";
import {
  LoginUserDocument,
  type LoginUserMutationVariables,
} from "@generated/graphql";
import { useNavigate } from "react-router";
import { restartWebSocket } from "@apolloClient/webSocketLink";

export const useLoginMutation = () => {
  const navigate = useNavigate();
  const [loginUser, result] = useMutation(LoginUserDocument, {
    onCompleted: () => {
      restartWebSocket();
      navigate("/app");
    },
  });

  const handleLoginUser = useCallback(
    async (args: LoginUserMutationVariables) => {
      await loginUser({
        variables: args,
      });
    },
    [loginUser]
  );

  return useMemo(
    (): [typeof handleLoginUser, typeof result] => [handleLoginUser, result],
    [handleLoginUser, result]
  );
};
