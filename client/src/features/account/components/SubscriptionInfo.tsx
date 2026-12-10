import {
  Badge,
  Box,
  Button,
  Group,
  Loader,
  Paper,
  Table,
  Title,
} from "@mantine/core";
import { IconAlertTriangle, IconCircleCheck } from "@tabler/icons-react";
import { TextTableCell } from "@lib/components/Table/TextTableCell";
import { SubscribeForm } from "./SubscribeForm";
import { useFetchAccountTransactions } from "@pages/account/hooks/useFetchAccountTransactions";
import { useCancelSubscription } from "../hooks/useCancelSubscription";

export const SubscriptionInfo = () => {
  const { subscription, subscriptStatus } = useFetchAccountTransactions();
  const [cancelSubscription, { loading }] = useCancelSubscription();

  return (
    <Box>
      <Group justify="space-between" align="center" my={10}>
        <Title order={5}>Subscription</Title>
        {subscriptStatus === "active" && (
          <Button
            disabled={loading}
            onClick={cancelSubscription}
            leftSection={loading ? <Loader size="xs" /> : undefined}
          >
            Cancel subscription
          </Button>
        )}
        {subscriptStatus !== "active" && <SubscribeForm />}
      </Group>
      <Paper withBorder>
        <Table aria-label="subscription details table">
          <Table.Thead>
            <Table.Tr>
              <TextTableCell style={{ maxWidth: 400 }}>
                Description
              </TextTableCell>
              <TextTableCell width={200}>Status</TextTableCell>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            <Table.Tr>
              <TextTableCell style={{ maxWidth: 400 }}>
                {subscription?.description || "---"}
              </TextTableCell>
              <TextTableCell width={200}>
                {subscription?.status === "active" ? (
                  <Badge
                    variant="outline"
                    color="green"
                    leftSection={<IconCircleCheck size={14} />}
                  >
                    Active subscription
                  </Badge>
                ) : (
                  <Badge
                    variant="outline"
                    color="yellow"
                    leftSection={<IconAlertTriangle size={14} />}
                  >
                    Inactive subscription
                  </Badge>
                )}
              </TextTableCell>
            </Table.Tr>
          </Table.Tbody>
        </Table>
      </Paper>
    </Box>
  );
};
