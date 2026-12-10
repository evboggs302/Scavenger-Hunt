import { TextInput } from "@mantine/core";
import { useController } from "react-hook-form";
import { FieldWrapper } from "@lib/components/Form/FieldWrapper";
import type { RegisterSchema } from "../../hooks/useRegisterResolver";

export const LastNameField = () => {
  const { field, fieldState } = useController<RegisterSchema, "lastName">({
    name: "lastName",
    defaultValue: "",
  });

  return (
    <FieldWrapper>
      <TextInput
        required
        {...field}
        data-testid="register-lastname"
        label="Last name"
        placeholder="Enter your last name"
        error={fieldState.error?.message}
      />
    </FieldWrapper>
  );
};
