import {
  clearLoginAttempts,
  isLoginBlocked,
  recordLoginFailure,
  resetLoginRateLimit,
} from "@utils/loginRateLimit";

const IP = "198.51.100.10";
const USERNAME = "ada";
const NOW = 1_700_000_000_000;
const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

describe("loginRateLimit", () => {
  beforeEach(() => {
    resetLoginRateLimit();
  });

  it("blocks the 6th attempt after 5 failures", () => {
    Array.from({ length: 5 }).forEach(() => {
      expect(isLoginBlocked(IP, USERNAME, NOW)).toBe(false);
      recordLoginFailure(IP, USERNAME, NOW);
    });

    expect(isLoginBlocked(IP, USERNAME, NOW)).toBe(true);
  });

  it("clears the count after a successful login", () => {
    Array.from({ length: 4 }).forEach(() => {
      recordLoginFailure(IP, USERNAME, NOW);
    });

    clearLoginAttempts(IP, USERNAME);

    Array.from({ length: 5 }).forEach(() => {
      expect(isLoginBlocked(IP, USERNAME, NOW)).toBe(false);
      recordLoginFailure(IP, USERNAME, NOW);
    });

    expect(isLoginBlocked(IP, USERNAME, NOW)).toBe(true);
  });

  it("allows attempts again 15 minutes after the block starts", () => {
    Array.from({ length: 5 }).forEach(() => {
      recordLoginFailure(IP, USERNAME, NOW);
    });

    expect(isLoginBlocked(IP, USERNAME, NOW + FIFTEEN_MINUTES_MS - 1)).toBe(
      true
    );
    expect(isLoginBlocked(IP, USERNAME, NOW + FIFTEEN_MINUTES_MS)).toBe(false);

    Array.from({ length: 5 }).forEach(() => {
      expect(isLoginBlocked(IP, USERNAME, NOW + FIFTEEN_MINUTES_MS)).toBe(
        false
      );
      recordLoginFailure(IP, USERNAME, NOW + FIFTEEN_MINUTES_MS);
    });

    expect(isLoginBlocked(IP, USERNAME, NOW + FIFTEEN_MINUTES_MS)).toBe(true);
  });

  it("keys by client IP and username, or by username when IP is missing", () => {
    Array.from({ length: 5 }).forEach(() => {
      recordLoginFailure(IP, USERNAME, NOW);
    });

    expect(isLoginBlocked("198.51.100.11", USERNAME, NOW)).toBe(false);
    expect(isLoginBlocked(IP, "grace", NOW)).toBe(false);

    resetLoginRateLimit();

    Array.from({ length: 5 }).forEach(() => {
      recordLoginFailure(undefined, USERNAME, NOW);
    });

    expect(isLoginBlocked(undefined, USERNAME, NOW)).toBe(true);
    expect(isLoginBlocked("", USERNAME, NOW)).toBe(true);
    expect(isLoginBlocked("   ", USERNAME, NOW)).toBe(true);
    expect(isLoginBlocked(IP, USERNAME, NOW)).toBe(false);
  });
});
