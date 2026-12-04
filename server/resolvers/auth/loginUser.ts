import { compareSync } from "bcryptjs";
import { MutationResolvers } from "@generated/graphql";
import { UserModel } from "@models/users";
import { AccountModel } from "@models/accounts";
import {
  AuthenticationError,
  throwResolutionError,
} from "@utils/apolloErrorHandlers";
import { createAndSaveToken, setSessionCookie } from "@utils/session";

export const loginUser: MutationResolvers["login"] = async (
  _parent: unknown,
  { input: { user_name, password } },
  { res },
  { operation: { name } }
) => {
  const user = await UserModel.getUserForLogin(user_name);
  if (!user) {
    return AuthenticationError({
      message: "Username does not exist.",
      location: name?.value,
    });
  } else if (!compareSync(password, user.hash)) {
    return AuthenticationError({
      message: "Incorrect password.",
      location: name?.value,
    });
  } else {
    const account = await AccountModel.findById(user.account).exec();

    if (!user.account || !account) {
      return throwResolutionError({
        message: "User does not have the proper accounts created.",
        location: name?.value,
      });
    }

    const session = await createAndSaveToken(user._id);

    if (!session) {
      return throwResolutionError({
        message: "Unable to find the newly saved user.",
        location: name?.value,
      });
    }

    setSessionCookie(res, session.sessionId, session.maxAgeMs);

    return {
      __typename: "AuthPayload",
      _id: user._id.toString(),
      success: true,
    };
  }
};
