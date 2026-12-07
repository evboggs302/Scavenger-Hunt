import { useCallback, useMemo } from "react";
import { useMutation } from "@apollo/client/react";
import { useNavigate } from "react-router";
import { RegisterUserDocument } from "@generated/graphql";
import { restartWebSocket } from "@apolloClient/webSocketLink";

type RegisterUserCallbackProps = {
  email: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
};

export const useRegisterMutation = () => {
  const navigate = useNavigate();
  const [registerUser, result] = useMutation(RegisterUserDocument, {
    onCompleted: () => {
      restartWebSocket();
      navigate("/app/account");
    },
  });

  const handlRegisterUser = useCallback(
    async ({
      email,
      username,
      password,
      firstName,
      lastName,
    }: RegisterUserCallbackProps) => {
      await registerUser({
        variables: {
          input: {
            email,
            password,
            user_name: username,
            first_name: firstName,
            last_name: lastName,
          },
        },
      });
    },
    [registerUser]
  );

  return useMemo(
    (): [typeof handlRegisterUser, typeof result] => [
      handlRegisterUser,
      result,
    ],
    [handlRegisterUser, result]
  );
};
