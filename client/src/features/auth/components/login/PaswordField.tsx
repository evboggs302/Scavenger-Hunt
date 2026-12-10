import { useState } from "react";
import { useController } from "react-hook-form";
import { Button, PasswordInput, Stack } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { FieldWrapper } from "@lib/components/Form/FieldWrapper";
import type { LoginSchema } from "@features/auth/hooks/useLoginResolver";
import { ForgotPassword } from "./ForgotPassword";

export const PasswordField = () => {
  const [visible, setVisible] = useState(false);
  const [opened, { toggle, close }] = useDisclosure(false);

  const { field, fieldState } = useController<LoginSchema, "password">({
    name: "password",
    defaultValue: "",
  });

  return (
    <>
      <FieldWrapper>
        <Stack gap="xs" w="100%">
          <PasswordInput
            required
            {...field}
            data-testid="login-password"
            label="Password"
            placeholder="••••••••••••"
            error={fieldState.error?.message}
            visible={visible}
            onVisibilityChange={setVisible}
            visibilityToggleButtonProps={{
              "aria-label": visible
                ? "hide the password"
                : "display the password",
            }}
          />
          <Button
            type="button"
            variant="subtle"
            onClick={toggle}
            style={{ alignSelf: "flex-start" }}
          >
            Forgot your password?
          </Button>
        </Stack>
      </FieldWrapper>
      {opened && <ForgotPassword handleClose={close} />}
    </>
  );
};
