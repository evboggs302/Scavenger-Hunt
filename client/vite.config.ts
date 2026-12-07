import { defineConfig, loadEnv } from "vite";
import reactSWC from "@vitejs/plugin-react-swc";
import svgrPlugin from "vite-plugin-svgr";

// for DEV purposes only
import { visualizer } from "rollup-plugin-visualizer";
import deadFile from "vite-plugin-deadfile";
import autoAlias from "vite-plugin-auto-alias";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, "../", "");
  const clientPort = +env.CLIENT_PORT;

  const autoAliasPlugin = ["development", "analyze", "deadfiles"].includes(mode)
    ? autoAlias()
    : undefined;

  const deadFilePlugin = ["analyze", "deadfiles"].includes(mode)
    ? deadFile({
        include: ["src/**"],
        exclude: ["**/*.graphql", "**/*.(spec|test|stories).(ts|tsx)"],
        outputDir: ".deadfiles",
        output: "dead-files.txt", // writes this txt file with all unused files
      })
    : undefined;

  const visualizerPlugin =
    mode === "analyze" ? visualizer({ open: true, gzipSize: true }) : undefined;

  return {
    name: "client-config",
    define: {
      "process.env.SENTRY_DSN": JSON.stringify(env.SENTRY_DSN),
      "process.env.CLIENT_URL": JSON.stringify(env.CLIENT_URL),
      "process.env.SERVER_URL_GQL": JSON.stringify(env.SERVER_URL_GQL),
      "process.env.SERVER_URL_SUBSCRIPTION": JSON.stringify(
        env.SERVER_URL_SUBSCRIPTION
      ),
      "process.env.STRIPE_PUBLIC_KEY": JSON.stringify(env.STRIPE_PUBLIC_KEY),
    },
    resolve: {
      tsconfigPaths: true,
    },
    plugins: [
      reactSWC({
        plugins: [["@swc/plugin-styled-components", {}]],
      }),
      svgrPlugin(),
      autoAliasPlugin,
      deadFilePlugin,
      visualizerPlugin,
    ],
    preview: {
      port: 8080,
    },
    server: {
      open: true,
      port: mode === "test" ? 8585 : clientPort,
    },
    test: {
      environment: "./src/test/jsdomWithNativeFetch.ts",
      globals: true,
      dir: "src",
      fileParallelism: true,
      setupFiles: "./src/test/setupTests.ts",
      passWithNoTests: true,
      exclude: [
        "**/node_modules/**",
        "**/.git/**",
        "**/playwright/**",
        "**/.deadfiles/**",
        "**/.storybook/**",
        "**/msw/**",
      ],
      coverage: {
        provider: "v8",
        reporter: ["text", "json", "html"],
        include: ["src/**/*.{ts,tsx}"],
        exclude: [
          "**/*.{stories|spec|test}.{ts|tsx}",
          "**/apolloClient/**",
          "**/generated/**",
          "**/graphql/**",
          "**/test/**",
        ],
      },
    },
    build: {
      outDir: "build",
      emptyOutDir: true,
      manifest: true,
      sourcemap: true,
      rolldownOptions: {
        external: ["**/*.stories.tsx"],
        treeshake: true,
        output: {
          minifyInternalExports: true,
          codeSplitting: {
            groups: [
              {
                name: "@react-router",
                test: /[\\/](react-router|@remix)[\\/]/,
              },
              {
                name: "@mui-vendor",
                test: /[\\/]@mui[\\/]/,
              },
            ],
          },
        },
      },
    },
  };
});
