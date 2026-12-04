import { createHash, randomBytes } from "crypto";

export const SESSION_COOKIE_NAME = "session";

/** 32 random bytes, encoded so the value is safe inside a cookie. */
export const createSessionId = () => randomBytes(32).toString("base64url");

/** SHA-256 hex digest. This is the only form of the session id stored in Mongo. */
export const hashSessionId = (sessionId: string) =>
  createHash("sha256").update(sessionId).digest("hex");

/**
 * Reads the session cookie from a raw Cookie header.
 * Returns null when the cookie is missing or empty. Does not look at any other header.
 */
export const readSessionId = (
  cookieHeader: string | undefined
): string | null => {
  if (!cookieHeader) {
    return null;
  }

  for (const part of cookieHeader.split(";")) {
    const separator = part.indexOf("=");
    if (separator === -1) {
      continue;
    }

    const name = part.slice(0, separator).trim();
    if (name !== SESSION_COOKIE_NAME) {
      continue;
    }

    const rawValue = part.slice(separator + 1).trim();
    if (!rawValue) {
      return null;
    }

    try {
      const value = decodeURIComponent(rawValue);
      return value.length > 0 ? value : null;
    } catch {
      return null;
    }
  }

  return null;
};
