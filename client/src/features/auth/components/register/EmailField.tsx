import { TextInput } from "@mantine/core";
import { useController } from "react-hook-form";
import { FieldWrapper } from "@lib/components/Form/FieldWrapper";
import type { RegisterSchema } from "../../hooks/useRegisterResolver";

export const EmailField = () => {
  const { field, fieldState } = useController<RegisterSchema, "email">({
    name: "email",
    defaultValue: "",
  });

  return (
    <FieldWrapper>
      <TextInput
        required
        {...field}
        data-testid="register-email"
        label="Email"
        placeholder="your@email.com"
        error={fieldState.error?.message}
      />
    </FieldWrapper>
  );
};
