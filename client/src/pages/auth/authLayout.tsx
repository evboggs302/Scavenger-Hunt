import type { ReactNode } from "react";
import { Card, Stack, type CardProps, type StackProps } from "@mantine/core";

type AuthCardProps = CardProps & {
  children: ReactNode;
};

export const AuthCard = ({ children, ...props }: AuthCardProps) => (
  <Card
    withBorder
    padding="xl"
    radius="md"
    w="100%"
    maw={450}
    mx="auto"
    display="flex"
    style={{
      flexDirection: "column",
      alignSelf: "center",
      gap: "var(--mantine-spacing-md)",
    }}
    sx={{
      boxShadow:
        "hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px",
      "[data-mantine-color-scheme='dark'] &": {
        boxShadow:
          "hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px",
      },
    }}
    {...props}
  >
    {children}
  </Card>
);

type AuthCardContainerProps = StackProps & {
  children: ReactNode;
};

export const AuthCardContainer = ({
  children,
  ...props
}: AuthCardContainerProps) => (
  <Stack
    justify="center"
    align="center"
    h="100%"
    w="100%"
    mih={0}
    p={{ base: "md", sm: "xl" }}
    pos="relative"
    style={{ overflow: "hidden" }}
    sx={{
      "&::before": {
        content: '""',
        display: "block",
        position: "absolute",
        zIndex: -1,
        inset: 0,
        backgroundImage:
          "radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))",
        backgroundRepeat: "no-repeat",
      },
      "[data-mantine-color-scheme='dark'] &::before": {
        backgroundImage:
          "radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))",
      },
    }}
    {...props}
  >
    {children}
  </Stack>
);
