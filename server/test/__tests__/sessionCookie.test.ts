import { createHash } from "crypto";
import {
  createSessionId,
  hashSessionId,
  readSessionId,
} from "@utils/sessionCookie";

describe("session cookies", () => {
  test("session ids are at least 32 bytes and are not stored in the clear", () => {
    const sessionId = createSessionId();
    const decoded = Buffer.from(sessionId, "base64url");
    const hash = hashSessionId(sessionId);

    expect(decoded.length).toBeGreaterThanOrEqual(32);
    expect(hash).toHaveLength(64);
    expect(hash).not.toBe(sessionId);
    expect(hash).toBe(createHash("sha256").update(sessionId).digest("hex"));
  });

  test("reads only the session cookie", () => {
    expect(readSessionId(undefined)).toBeNull();
    expect(readSessionId("")).toBeNull();
    expect(readSessionId("session=")).toBeNull();
    expect(readSessionId("other=abc")).toBeNull();
    expect(readSessionId("other=abc; session=raw-id")).toBe("raw-id");
    expect(readSessionId("session=abc%2Bdef; theme=dark")).toBe("abc+def");
  });

  test("ignores a malformed session cookie", () => {
    expect(readSessionId("session=%E0%A4%A")).toBeNull();
  });
});
