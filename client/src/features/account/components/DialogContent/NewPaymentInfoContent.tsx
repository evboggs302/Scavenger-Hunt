import { useCallback, useState } from "react";
import { Box, Button, Group, Text } from "@mantine/core";
import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { useCreateSubscription } from "@features/account/hooks/useCreateSubscription";
import { useUserContext } from "@lib/context/UserContext";
import { useToast } from "@lib/hooks/useToast";

interface NewPaymentInfoContentProps {
  onClose: () => void;
}

export const NewPaymentInfoContent = ({
  onClose,
}: NewPaymentInfoContentProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const [toast] = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const { data: userData } = useUserContext();

  const [createSubscription, { data, loading }] = useCreateSubscription();

  const somethingLoading = loading || isLoading;
  const toggleIsLoading = useCallback(() => setIsLoading((val) => !val), []);

  const createNewSubscription = useCallback(async () => {
    toggleIsLoading();
    if (!stripe || !elements) {
      toast({
        variant: "error",
        message: "Unable to create a subscription; Stripe element issue.",
      });
      toggleIsLoading();
      return;
    }

    try {
      // VALIDATE STRIPE ELEMENTS
      const { error: submitError } = await elements.submit();
      if (submitError) {
        return new Error("Stripe elements have an error.");
      }

      const { paymentMethod, error: paymentMethodErr } =
        await stripe.createPaymentMethod({
          elements,
          params: {
            type: "card",
            billing_details: {
              name: `${userData?.user.first_name} ${userData?.user.last_name}`,
              email: userData?.user.email,
            },
          },
        });

      if (!paymentMethod || paymentMethodErr) {
        throw new Error();
      }

      // SEND TO SERVER TO SAVE PAYMENT METHOD AND CREATE SUBSCRIPTION
      await createSubscription(paymentMethod.id);

      if (!data?.result) {
        throw new Error("No subscription returned.");
      }

      // CONFIRM THE PAYMENT VIA STRIPE
      const { error: confirmationError } = await stripe.confirmPayment({
        elements,
        clientSecret: data.result.clientSecret || "",
        confirmParams: {
          return_url: "",
        },
      });

      if (confirmationError) {
        throw new Error(confirmationError.message);
      }

      toast({ variant: "success", message: "Success!" });
      onClose();
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "There was a problem creating your subscription.";

      toast({
        variant: "error",
        message: `Uh-oh! ${message}`,
      });

      toggleIsLoading();
      return;
    }
  }, [
    createSubscription,
    data?.result,
    elements,
    onClose,
    stripe,
    toast,
    toggleIsLoading,
    userData?.user.email,
    userData?.user.first_name,
    userData?.user.last_name,
  ]);

  return (
    <>
      <Text>Please provide the below payment information.</Text>
      {/* Stripe's card element uses a light appearance. */}
      <Box
        style={{
          backgroundColor: "white",
          color: "#111",
          borderRadius: 8,
          padding: 12,
          margin: "10px auto 50px",
        }}
      >
        <PaymentElement />
      </Box>
      <Group justify="flex-end">
        <Button color="red" variant="subtle" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="outline"
          disabled={!stripe || somethingLoading}
          loading={somethingLoading}
          onClick={createNewSubscription}
        >
          Subscribe
        </Button>
      </Group>
    </>
  );
};
