import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { Alert, Divider } from "@mantine/core";
import { useFetchAccountTransactions } from "../hooks/useFetchAccountTransactions";
import { CircularLoading } from "@lib/components/Loading/CircularLoading";
import { ChargesTable } from "@features/account/components/ChargesTable/ChargesTable";
import { SubscriptionInfo } from "@features/account/components/SubscriptionInfo";
import { useFetchSubscriptionProduct } from "../hooks/useFetchSubscriptionProduct";

const stripePromise = loadStripe(process.env.STRIPE_PUBLIC_KEY as string);

export const AccountsPageContent = () => {
  const { subscriptStatus, loading: accountLoading } =
    useFetchAccountTransactions();

  const { data, loading: productLoading } = useFetchSubscriptionProduct();

  if (accountLoading || productLoading) {
    return <CircularLoading />;
  }

  const amount = data?.subscription.amount;

  return (
    <>
      {subscriptStatus !== "active" && (
        <Alert color="blue">
          Your account does not have an active subscription.
        </Alert>
      )}
      <Elements
        stripe={stripePromise}
        options={{
          mode: "subscription",
          currency: "usd",
          amount,
          setupFutureUsage: "off_session",
          paymentMethodTypes: ["card"],
          paymentMethodCreation: "manual",
        }}
      >
        <SubscriptionInfo />
        <Divider my={18} />
        <ChargesTable />
      </Elements>
    </>
  );
};
