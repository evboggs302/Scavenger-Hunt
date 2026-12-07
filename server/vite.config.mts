import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, "../", "");

  return {
    name: "node-config",
    define: {
      "process.env.SERVER_URL_GQL": JSON.stringify(env.SERVER_URL_GQL),
      "process.env.CLIENT_URL": JSON.stringify(env.CLIENT_URL),
    },
    resolve: {
      tsconfigPaths: true,
    },
    test: {
      environment: "node",
      globals: true,
      root: "./test/__tests__",
      isolate: true,
      passWithNoTests: true,
      fileParallelism: true,
      coverage: {
        provider: "v8",
        reporter: ["text", "json"],
        include: [
          "controllers/**/*",
          "models/**/*",
          "resolvers/**/*",
          "utils/**/*",
        ],
      },
    },
  };
});
