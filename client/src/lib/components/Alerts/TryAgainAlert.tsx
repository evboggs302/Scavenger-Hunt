import { Alert } from "@mantine/core";

type Props = {
  message?: string;
};

export const TryAgainAlert = ({ message }: Props) => {
  const allertMessage = message
    ? `${message} Please try again later.`
    : "Please try again later.";

  return <Alert color="red">{allertMessage}</Alert>;
};
