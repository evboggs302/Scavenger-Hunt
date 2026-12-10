import { FormProvider, type SubmitHandler, useForm } from "react-hook-form";
import { Button, Divider, Loader, Stack, Title } from "@mantine/core";
import { GoogleIcon, FacebookIcon } from "@lib/components/Icons/CustomIcons";
import { useLoginMutation } from "@features/auth/hooks/useLoginMutation";
import {
  type LoginSchema,
  useLoginResolver,
} from "@features/auth/hooks/useLoginResolver";
import { AuthCardContainer, AuthCard } from "./authLayout";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { UsernameField } from "@features/auth/components/login/UsernameField";
import { PasswordField } from "@features/auth/components/login/PaswordField";

type Inputs = LoginSchema & {
  onSubmitError?: string;
};

export const SignInCard = () => {
  const [loginMutation, { loading }] = useLoginMutation();
  const [resolver] = useLoginResolver();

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
      await loginMutation(formData);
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
            data-testid="login-title"
            order={1}
            size="h2"
            style={{ fontSize: "clamp(2rem, 10vw, 2.15rem)" }}
          >
            Sign in
          </Title>
          {onSubmitError && <TryAgainAlert message={onSubmitError.message} />}
          <Stack component="form" gap="sm" onSubmit={handleSubmit(onSubmit)}>
            <UsernameField />
            <PasswordField />
            <Button
              data-testid="login-submit"
              type="submit"
              disabled={!isValid || loading}
              fullWidth
              rightSection={loading ? <Loader size={20} /> : undefined}
            >
              Sign in
            </Button>
          </Stack>
          <Divider label="or" />
          <Stack gap="sm">
            <Button
              fullWidth
              variant="outline"
              onClick={() => alert("Sign in with Google")}
              leftSection={<GoogleIcon />}
            >
              Sign in with Google
            </Button>
            <Button
              fullWidth
              variant="outline"
              onClick={() => alert("Sign in with Facebook")}
              leftSection={<FacebookIcon />}
            >
              Sign in with Facebook
            </Button>
          </Stack>
        </AuthCard>
      </AuthCardContainer>
    </FormProvider>
  );
};
