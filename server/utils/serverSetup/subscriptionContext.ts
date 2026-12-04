import type { IncomingMessage } from "http";
import type { ServerOptions } from "graphql-ws";
import { AuthenticationError } from "../apolloErrorHandlers";
import { loadSessionById, readSessionId } from "../session";
import type { UserPayload } from "@generated/graphql";

export type SubscriptionContext = {
  user: UserPayload;
  /** SHA-256 hash of the session cookie. Never the raw session id. */
  token: string;
};

const cookieHeaderFromUpgrade = (extra: unknown): string | undefined => {
  if (!extra || typeof extra !== "object" || !("request" in extra)) {
    return undefined;
  }

  const request = (extra as { request?: IncomingMessage }).request;
  const cookie = request?.headers.cookie;
  return typeof cookie === "string" ? cookie : undefined;
};

export const createSubscriptionContext: ServerOptions["context"] = async (
  ctx
) => {
  // The browser sends the HttpOnly session cookie on the upgrade request.
  // connectionParams are client-controlled and must not be used for auth.
  const sessionId = readSessionId(cookieHeaderFromUpgrade(ctx.extra));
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

  return { user: session.user, token: session.token };
};
