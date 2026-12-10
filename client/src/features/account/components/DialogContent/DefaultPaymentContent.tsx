import { useCallback, useState } from "react";
import { Button, Checkbox, Group, Stack, Text } from "@mantine/core";
import { useFetchPaymentMethod } from "@features/account/hooks/useFetchPaymentMethod";
import { CircularLoading } from "@lib/components/Loading/CircularLoading";
import { useResubscribe } from "@features/account/hooks/useResubscribe";
import { useToast } from "@lib/hooks/useToast";

interface DefaultPaymentContentProps {
  onClose: () => void;
}

export const DefaultPaymentContent = ({
  onClose,
}: DefaultPaymentContentProps) => {
  const [toast] = useToast();
  const [confirmDefault, setConfirmDefault] = useState(false);
  const {
    data,
    error,
    loading: defaultPaymentMethodLoading,
  } = useFetchPaymentMethod();
  const [resubscribe, { error: resubscribeErr, loading }] = useResubscribe();

  const toggleUseDefault = useCallback(
    () => setConfirmDefault((val) => !val),
    []
  );

  const onResubscribe = useCallback(async () => {
    try {
      await resubscribe();
    } catch {
      toast({
        variant: "error",
        message: "Unable to create a subscription; Stripe element issue.",
      });

      return;
    }
  }, [resubscribe, toast]);

  return (
    <>
      <Text>
        Confirm you would like to use the default payment method on file.
      </Text>
      {defaultPaymentMethodLoading && <CircularLoading />}
      {!defaultPaymentMethodLoading && (
        <Stack gap="xs" my={10}>
          <Text>
            Brand:{" "}
            {data?.defaultPaymentMethod?.brand.toUpperCase() || "unavailable"}
          </Text>
          <Text>
            Last 4: {data?.defaultPaymentMethod?.last4 || "unavailable"}
          </Text>
          <Checkbox
            data-testid="use-default-payment-method"
            checked={confirmDefault}
            onChange={toggleUseDefault}
            label="Use default payment method."
            mb={40}
          />
        </Stack>
      )}
      <Group justify="flex-end">
        <Button color="red" variant="subtle" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="outline"
          disabled={loading || !confirmDefault || !!error || !!resubscribeErr}
          loading={loading}
          onClick={onResubscribe}
        >
          Subscribe
        </Button>
      </Group>
    </>
  );
};
