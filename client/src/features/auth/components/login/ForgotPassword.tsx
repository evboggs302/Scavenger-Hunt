import type { FormEvent } from "react";
import { Button, Group, Modal, Text, TextInput } from "@mantine/core";

interface ForgotPasswordProps {
  handleClose: () => void;
}

export const ForgotPassword = ({ handleClose }: ForgotPasswordProps) => {
  return (
    <Modal opened onClose={handleClose} title="Reset password">
      <form
        onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          handleClose();
        }}
      >
        <Text>
          Enter your account&apos;s email address, and we&apos;ll send you a
          link to reset your password.
        </Text>
        <TextInput
          autoFocus
          required
          mt="md"
          id="email"
          name="email"
          label="Email address"
          placeholder="Email address"
          type="email"
          data-autofocus
        />
        <Group justify="flex-end" mt="lg">
          <Button type="button" variant="default" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit">Continue</Button>
        </Group>
      </form>
    </Modal>
  );
};
