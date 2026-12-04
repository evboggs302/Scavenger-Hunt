// Per-process memory only; counters reset on restart and are not shared across instances.

const MAX_FAILED_ATTEMPTS = 5;
const BLOCK_MS = 15 * 60 * 1000;

type AttemptState = {
  failures: number;
  /** Epoch ms when the block lifts. 0 means the key is not blocked. */
  blockedUntil: number;
};

const attempts = new Map<string, AttemptState>();

const normalizeIp = (ip: string | undefined): string | undefined => {
  const trimmed = ip?.trim();
  return trimmed ? trimmed : undefined;
};

const attemptKey = (ip: string | undefined, username: string): string => {
  const clientIp = normalizeIp(ip);
  return clientIp
    ? JSON.stringify([clientIp, username])
    : JSON.stringify([username]);
};

const activeState = (key: string, now: number): AttemptState | undefined => {
  const state = attempts.get(key);
  if (!state) return undefined;
  if (state.blockedUntil !== 0 && state.blockedUntil <= now) {
    attempts.delete(key);
    return undefined;
  }
  return state;
};

export const isLoginBlocked = (
  ip: string | undefined,
  username: string,
  now = Date.now()
): boolean => {
  const state = activeState(attemptKey(ip, username), now);
  return state !== undefined && state.blockedUntil > now;
};

export const recordLoginFailure = (
  ip: string | undefined,
  username: string,
  now = Date.now()
): void => {
  const key = attemptKey(ip, username);
  const state = activeState(key, now);
  if (state && state.blockedUntil > now) return;

  const failures = (state?.failures ?? 0) + 1;
  attempts.set(key, {
    failures,
    blockedUntil: failures >= MAX_FAILED_ATTEMPTS ? now + BLOCK_MS : 0,
  });
};

export const clearLoginAttempts = (
  ip: string | undefined,
  username: string
): void => {
  attempts.delete(attemptKey(ip, username));
};

export const resetLoginRateLimit = (): void => {
  attempts.clear();
};
