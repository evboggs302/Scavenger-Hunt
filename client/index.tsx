import * as Sentry from "@sentry/react";
import { createRoot } from "react-dom/client";
import { ColorSchemeScript } from "@mantine/core";
import { ApolloClientProvider } from "@apolloClient/apolloClient";
import { AppRouter } from "@routes/AppRouter";
import { AppMantineProviders } from "@lib/context/AppMantineProviders";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: window.location.hostname,
  beforeSend(event) {
    if (process.env.PROD) {
      // Only send events from prod env
      return event;
    }
    return null;
  },
});

createRoot(document.getElementById("root")!).render(
  <>
    <ColorSchemeScript defaultColorScheme="dark" />
    <ApolloClientProvider>
      <AppMantineProviders>
        <AppRouter />
      </AppMantineProviders>
    </ApolloClientProvider>
  </>
);
