import { TextInput } from "@mantine/core";
import { useController } from "react-hook-form";
import { FieldWrapper } from "@lib/components/Form/FieldWrapper";
import type { RegisterSchema } from "../../hooks/useRegisterResolver";

export const UsernameField = () => {
  const { field, fieldState } = useController<RegisterSchema, "username">({
    name: "username",
    defaultValue: "",
  });

  return (
    <FieldWrapper>
      <TextInput
        required
        {...field}
        data-testid="register-username"
        label="Username"
        placeholder="bob123"
        error={fieldState.error?.message}
      />
    </FieldWrapper>
  );
};
