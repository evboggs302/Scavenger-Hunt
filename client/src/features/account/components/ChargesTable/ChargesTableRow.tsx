import { unix } from "dayjs";
import { Table, ThemeIcon } from "@mantine/core";
import { IconAlertCircle, IconCircleCheck } from "@tabler/icons-react";
import type { StripeCharge } from "@generated/graphql";
import { formatCentsToDollars } from "@features/account/model/formatCentsToDollars";

type ChargesTableRowProps = {
  charge: StripeCharge;
};

export const ChargesTableRow = ({ charge }: ChargesTableRowProps) => {
  const { date, description, amount, paymentCard, status } = charge;
  const succeeded = status === "succeeded";

  return (
    <>
      <Table.Td>
        <ThemeIcon
          variant="light"
          color={succeeded ? "green" : "red"}
          size="md"
        >
          {succeeded ? (
            <IconCircleCheck size={18} />
          ) : (
            <IconAlertCircle size={18} />
          )}
        </ThemeIcon>
      </Table.Td>
      <Table.Td>{unix(date).format("LL")}</Table.Td>
      <Table.Td>{description}</Table.Td>
      <Table.Td>{formatCentsToDollars(amount)}</Table.Td>
      <Table.Td>{paymentCard.brand?.toUpperCase()}</Table.Td>
      <Table.Td>{paymentCard.last4}</Table.Td>
      <Table.Td></Table.Td>
    </>
  );
};
