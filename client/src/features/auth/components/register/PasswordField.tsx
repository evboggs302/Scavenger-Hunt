import { useState } from "react";
import { useController } from "react-hook-form";
import { PasswordInput } from "@mantine/core";
import { FieldWrapper } from "@lib/components/Form/FieldWrapper";
import type { RegisterSchema } from "../../hooks/useRegisterResolver";

export const PasswordField = () => {
  const [visible, setVisible] = useState(false);

  const { field, fieldState } = useController<RegisterSchema, "password">({
    name: "password",
    defaultValue: "",
  });

  return (
    <FieldWrapper>
      <PasswordInput
        required
        {...field}
        data-testid="register-password"
        label="Password"
        placeholder="••••••••••••"
        error={fieldState.error?.message}
        visible={visible}
        onVisibilityChange={setVisible}
        visibilityToggleButtonProps={{
          "aria-label": visible ? "hide the password" : "display the password",
        }}
      />
    </FieldWrapper>
  );
};
