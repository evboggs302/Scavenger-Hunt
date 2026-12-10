import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/notifications/styles.css";

import type { PropsWithChildren } from "react";
import { MantineProvider } from "@mantine/core";
import { DatesProvider } from "@mantine/dates";
import { emotionTransform, MantineEmotionProvider } from "@mantine/emotion";
import { Notifications } from "@mantine/notifications";
import dayjs from "dayjs";

export const AppMantineProviders = ({ children }: PropsWithChildren) => {
  return (
    <MantineProvider
      defaultColorScheme="dark"
      stylesTransform={emotionTransform}
      theme={{
        components: {
          Table: {
            styles: {
              th: { textAlign: "center" },
              td: { textAlign: "center" },
            },
          },
        },
      }}
      env={import.meta.env.MODE === "test" ? "test" : "default"}
    >
      <MantineEmotionProvider>
        <DatesProvider settings={{ locale: dayjs.locale() }}>
          <Notifications position="bottom-right" limit={3} autoClose={3000} />
          {children}
        </DatesProvider>
      </MantineEmotionProvider>
    </MantineProvider>
  );
};
