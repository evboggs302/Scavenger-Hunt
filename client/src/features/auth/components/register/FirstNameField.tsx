import { TextInput } from "@mantine/core";
import { useController } from "react-hook-form";
import { FieldWrapper } from "@lib/components/Form/FieldWrapper";
import type { RegisterSchema } from "../../hooks/useRegisterResolver";

export const FirstNameField = () => {
  const { field, fieldState } = useController<RegisterSchema, "firstName">({
    name: "firstName",
    defaultValue: "",
  });

  return (
    <FieldWrapper>
      <TextInput
        required
        {...field}
        data-testid="register-firstname"
        label="First name"
        placeholder="Enter your first name"
        error={fieldState.error?.message}
      />
    </FieldWrapper>
  );
};
