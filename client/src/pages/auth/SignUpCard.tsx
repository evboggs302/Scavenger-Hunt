import { FormProvider, type SubmitHandler, useForm } from "react-hook-form";
import { Button, Divider, Loader, Stack, Text, Title } from "@mantine/core";
import { useRegisterMutation } from "@features/auth/hooks/useRegisterMutation";
import {
  type RegisterSchema,
  useRegisterResolver,
} from "@features/auth/hooks/useRegisterResolver";
import { AuthCardContainer, AuthCard } from "./authLayout";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { FirstNameField } from "@features/auth/components/register/FirstNameField";
import { UsernameField } from "@features/auth/components/register/UsernameField";
import { PasswordField } from "@features/auth/components/register/PasswordField";
import { LastNameField } from "@features/auth/components/register/LastNameField";
import { SignUpAlternates } from "@features/auth/components/register/SignUpAlternates";
import { EmailField } from "@features/auth/components/register/EmailField";

type Inputs = RegisterSchema & {
  onSubmitError?: string;
};

export const SignUpCard = () => {
  const [registerMutation, { loading }] = useRegisterMutation();
  const [resolver] = useRegisterResolver();

  const methods = useForm<Inputs>({
    mode: "onTouched",
    resolver,
  });

  const {
    reset,
    trigger,
    setError,
    clearErrors,
    handleSubmit,
    formState: {
      isValid,
      errors: { onSubmitError },
    },
  } = methods;

  const onSubmit: SubmitHandler<Inputs> = async (formData) => {
    clearErrors("onSubmitError");
    await trigger();

    try {
      await registerMutation(formData);
    } catch (err) {
      reset();
      if (err instanceof Error) {
        setError("onSubmitError", { type: "error", message: err.message });
      } else {
        setError("onSubmitError", {
          type: "error",
          message: "An unknown error occurred.",
        });
      }
    }
  };

  return (
    <FormProvider {...methods}>
      <AuthCardContainer>
        <AuthCard>
          <Title
            data-testid="register-title"
            order={1}
            size="h2"
            style={{ fontSize: "clamp(2rem, 10vw, 2.15rem)" }}
          >
            Sign up
          </Title>
          {onSubmitError && <TryAgainAlert message={onSubmitError.message} />}
          <Stack component="form" gap="sm" onSubmit={handleSubmit(onSubmit)}>
            <FirstNameField />
            <LastNameField />
            <EmailField />
            <UsernameField />
            <PasswordField />
            <Button
              data-testid="register-submit"
              type="submit"
              disabled={!isValid || loading}
              fullWidth
              rightSection={loading ? <Loader size={20} /> : undefined}
            >
              Sign up
            </Button>
          </Stack>
          <Divider label={<Text c="dimmed">or</Text>} />
          <SignUpAlternates />
        </AuthCard>
      </AuthCardContainer>
    </FormProvider>
  );
};
