import { TextInput } from "@mantine/core";
import { useController } from "react-hook-form";
import type { LoginSchema } from "@features/auth/hooks/useLoginResolver";

export const UsernameField = () => {
  const { field, fieldState } = useController<LoginSchema, "username">({
    name: "username",
    defaultValue: "",
  });

  return (
    <TextInput
      required
      {...field}
      data-testid="login-username"
      label="Username"
      placeholder="your@email.com"
      error={fieldState.error?.message}
    />
  );
};
