import { compareSync, hashSync } from "bcryptjs";
import { MutationResolvers } from "@generated/graphql";
import { UserModel } from "@models/users";
import { AccountModel } from "@models/accounts";
import {
  AuthenticationError,
  throwResolutionError,
} from "@utils/apolloErrorHandlers";
import { createAndSaveToken, setSessionCookie } from "@utils/session";
import {
  clearLoginAttempts,
  isLoginBlocked,
  recordLoginFailure,
} from "@utils/loginRateLimit";

const INVALID_USERNAME_OR_PASSWORD = "Invalid username or password.";

// Generated once so a missing user does not return faster than a wrong password.
const DUMMY_PASSWORD_HASH = hashSync("invalid-login-timing-placeholder", 15);

export const loginUser: MutationResolvers["login"] = async (
  _parent: unknown,
  { input: { user_name, password } },
  { req, res },
  { operation: { name } }
) => {
  const clientIp = req.ip;

  if (isLoginBlocked(clientIp, user_name)) {
    return AuthenticationError({
      message: INVALID_USERNAME_OR_PASSWORD,
      location: name?.value,
    });
  }

  const user = await UserModel.getUserForLogin(user_name);
  if (!user) {
    void compareSync(password, DUMMY_PASSWORD_HASH);
    recordLoginFailure(clientIp, user_name);
    return AuthenticationError({
      message: INVALID_USERNAME_OR_PASSWORD,
      location: name?.value,
    });
  } else if (!compareSync(password, user.hash)) {
    recordLoginFailure(clientIp, user_name);
    return AuthenticationError({
      message: INVALID_USERNAME_OR_PASSWORD,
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

    clearLoginAttempts(clientIp, user_name);
    setSessionCookie(res, session.sessionId, session.maxAgeMs);

    return {
      __typename: "AuthPayload",
      _id: user._id.toString(),
      success: true,
    };
  }
};
