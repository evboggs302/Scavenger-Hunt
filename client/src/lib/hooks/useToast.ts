import { useCallback, useId } from "react";
import { notifications } from "@mantine/notifications";

export type ToastVariant = "default" | "success" | "error" | "warning" | "info";

type UseToastProps = {
  message?: string;
  variant?: ToastVariant;
};

const COLOR_BY_VARIANT: Record<ToastVariant, string> = {
  default: "gray",
  success: "green",
  error: "red",
  warning: "yellow",
  info: "blue",
};

const DEFAULT_MESSAGE = "Uh oh! An error ocurred. Please try again later.";

export const useToast = () => {
  const hookId = useId();

  const toast = useCallback(
    ({
      variant = "default",
      message = DEFAULT_MESSAGE,
    }: UseToastProps = {}) => {
      return notifications.show({
        id: hookId,
        message,
        color: COLOR_BY_VARIANT[variant],
        autoClose: variant === "error" ? 8_000 : 3_000,
      });
    },
    [hookId]
  );

  return [toast];
};
