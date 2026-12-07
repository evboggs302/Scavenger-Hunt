import { AccountModel } from "@models/accounts";
import { AuthenticationError } from "@utils/apolloErrorHandlers";
import { loadSessionById, readSessionId } from "@utils/session";
import { createBsonObjectId } from "@utils/transforms/createBsonObjectId";

import type { ExpressMiddlewareOptions } from "@as-integrations/express4";
import type { ApolloServerContext } from "@/types/ApolloServerContextType";
import type { UserPayload } from "@generated/graphql";
import type { AccountDocument } from "@models/accounts";

const PUBLIC_OPERATIONS = [
  "RegisterUser",
  "UsernameExists",
  "LoginUser",
  "EmailExists",
];

export const apolloServerMiddlewareOptions: ExpressMiddlewareOptions<ApolloServerContext> =
  {
    context: async ({ req, res }) => {
      if (PUBLIC_OPERATIONS.includes(req.body?.operationName)) {
        return {
          req,
          res,
          token: "",
          user: {} as UserPayload,
          accounts: {} as AccountDocument,
        };
      }

      const sessionId = readSessionId(req.headers.cookie);
      if (!sessionId) {
        return AuthenticationError({
          message: "You are not authorized.",
          location: "ServerMiddleware",
        });
      }

      const session = await loadSessionById(sessionId);
      if (!session) {
        return AuthenticationError({
          message:
            "Expired or invalid token. If you have an account, please try logging back in.",
          location: "ServerMiddleware",
        });
      }

      const acct_id = createBsonObjectId(session.user.account);
      const accounts = await AccountModel.findById(acct_id);

      if (!accounts) {
        return AuthenticationError({
          message:
            "There was a problem locating your account information. Please reach out to the sites admin.",
          location: "ServerMiddleware",
        });
      }

      return {
        req,
        res,
        token: session.token,
        user: session.user,
        accounts,
      };
    },
  };
