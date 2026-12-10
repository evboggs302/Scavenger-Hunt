import { Link } from "react-router";
import { Anchor, Button, Stack, Text } from "@mantine/core";
import { FacebookIcon, GoogleIcon } from "@lib/components/Icons/CustomIcons";

export const SignUpAlternates = () => {
  return (
    <Stack gap="sm">
      <Button
        fullWidth
        variant="outline"
        onClick={() => alert("Sign up with Google")}
        leftSection={<GoogleIcon />}
      >
        Sign up with Google
      </Button>
      <Button
        fullWidth
        variant="outline"
        onClick={() => alert("Sign up with Facebook")}
        leftSection={<FacebookIcon />}
      >
        Sign up with Facebook
      </Button>
      <Text ta="center">
        Already have an account?{" "}
        <Anchor component={Link} to="/login">
          Sign in
        </Anchor>
      </Text>
    </Stack>
  );
};
