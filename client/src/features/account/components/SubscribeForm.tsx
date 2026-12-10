import { useCallback, useState } from "react";
import { Button, Modal } from "@mantine/core";
import { useFetchPaymentMethod } from "../hooks/useFetchPaymentMethod";
import { NewPaymentInfoContent } from "./DialogContent/NewPaymentInfoContent";
import { DefaultPaymentContent } from "./DialogContent/DefaultPaymentContent";

export const SubscribeForm: React.FC = () => {
  const [isDialogOpen, setDialogOpen] = useState(false);

  const toggleDialogOpen = useCallback(() => setDialogOpen((val) => !val), []);

  const { data: defaultPaymentResult } = useFetchPaymentMethod();

  const hasDefaultPaymentMethod =
    !!defaultPaymentResult?.defaultPaymentMethod?.id;

  return (
    <>
      <Button color="green" onClick={toggleDialogOpen}>
        Create NEW subscription
      </Button>
      {isDialogOpen && (
        <Modal
          opened
          onClose={toggleDialogOpen}
          title={
            <span data-testid="create-subscription">
              Create New Subscription
            </span>
          }
        >
          {hasDefaultPaymentMethod && (
            <DefaultPaymentContent onClose={toggleDialogOpen} />
          )}
          {!hasDefaultPaymentMethod && (
            <NewPaymentInfoContent onClose={toggleDialogOpen} />
          )}
        </Modal>
      )}
    </>
  );
};
