import type { Environment } from "vitest/environments";
import { builtinEnvironments } from "vitest/environments";

const jsdom = builtinEnvironments.jsdom;

const fetchGlobals = [
  "fetch",
  "Request",
  "Response",
  "Headers",
  "AbortController",
  "AbortSignal",
  "URL",
  "URLSearchParams",
] as const;

/**
 * jsdom replaces fetch-related globals with its own copies. Node 24+ undici
 * brand-checks AbortSignal, so jsdom's signal fails `instanceof AbortSignal`.
 */
export default {
  ...jsdom,
  async setup(global, options) {
    const natives = Object.fromEntries(
      fetchGlobals.map((name) => [name, global[name]])
    );

    const env = await jsdom.setup(global, options);

    for (const name of fetchGlobals) {
      global[name] = natives[name];
      if (global.window) {
        global.window[name] = natives[name];
      }
    }

    return env;
  },
} satisfies Environment;
