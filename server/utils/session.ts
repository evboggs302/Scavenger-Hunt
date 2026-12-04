import config from "@/config";
import { TokenModel } from "@models/token_storage";
import { UserModel } from "@models/users";
import { throwResolutionError } from "@utils/apolloErrorHandlers";
import type { UserPayload } from "@generated/graphql";
import type { Response } from "express";
import type { Types } from "mongoose";
import parseDuration from "parse-duration";
import {
  createSessionId,
  hashSessionId,
  readSessionId,
  SESSION_COOKIE_NAME,
} from "./sessionCookie";

export { readSessionId, hashSessionId, SESSION_COOKIE_NAME };

const sessionCookieBase = () => ({
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  secure: process.env.NODE_ENV === "production",
});

export const setSessionCookie = (
  res: Response,
  sessionId: string,
  maxAgeMs: number
) => {
  res.cookie(SESSION_COOKIE_NAME, sessionId, {
    ...sessionCookieBase(),
    maxAge: maxAgeMs,
  });
};

export const clearSessionCookie = (res: Response) => {
  res.clearCookie(SESSION_COOKIE_NAME, sessionCookieBase());
};

const sessionMaxAgeMs = () => {
  const maxAgeMs = parseDuration(config.ACCESS_TOKEN_DURATION);
  if (typeof maxAgeMs !== "number" || maxAgeMs <= 0) {
    return null;
  }
  return maxAgeMs;
};

/**
 * Creates an opaque session id, stores only its SHA-256 hash, and returns the
 * raw id so the caller can set it as an HttpOnly cookie. The raw id is never persisted.
 */
export const createAndSaveToken = async (user_id: Types.ObjectId) => {
  const maxAgeMs = sessionMaxAgeMs();
  if (!maxAgeMs) {
    return throwResolutionError({
      message: "Unable to create session",
      location: "createAndSaveToken",
    });
  }

  const sessionId = createSessionId();
  const token = hashSessionId(sessionId);

  try {
    await TokenModel.create({
      token,
      issuedToUser: user_id,
      issuedAt: new Date(),
      expireAt: new Date(Date.now() + maxAgeMs),
    });
    return { sessionId, maxAgeMs };
  } catch (err) {
    return throwResolutionError({
      message: "Unable to create session",
      location: "createAndSaveToken",
      err,
    });
  }
};

/**
 * Loads the user for a raw session id taken from the session cookie.
 * The password hash is stripped before the user leaves this function.
 */
export const loadSessionById = async (
  sessionId: string
): Promise<{ token: string; user: UserPayload } | null> => {
  const token = hashSessionId(sessionId);
  const storedToken = await TokenModel.findOne({ token })
    .select({ issuedToUser: 1, expireAt: 1 })
    .exec();

  if (
    !storedToken?.issuedToUser ||
    storedToken.expireAt.getTime() <= Date.now()
  ) {
    return null;
  }

  const user = await UserModel.findOne({
    _id: storedToken.issuedToUser,
  })
    .select({ hash: 0 })
    .exec();

  if (!user) {
    return null;
  }

  return {
    token,
    user: user.transformWithoutHash(),
  };
};
