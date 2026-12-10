import { Button, Group, Modal } from "@mantine/core";
import { FormProvider, type SubmitHandler, useForm } from "react-hook-form";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import {
  type CluesFormState,
  useCluesResolver,
} from "@features/clues/hooks/useCreateCluesResolver";
import { useCreateCluesMutation } from "@features/clues/hooks/useCreateCluesMutation";
import { CreateCluesDialogContent } from "./CreateCluesDialogContent";
import { CluesDialogTitle } from "./CluesDialogTitle";
import { CluesDialogSubtitle } from "./CluesDialogSubtitle";

type CreateDialogProps = {
  handleClose: () => void;
};

export const CreateCluesDialog = ({ handleClose }: CreateDialogProps) => {
  const [resolver] = useCluesResolver();
  const [createClues, { loading }] = useCreateCluesMutation();

  const methods = useForm<CluesFormState>({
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

  const onSubmit: SubmitHandler<CluesFormState> = async (formData) => {
    clearErrors("onSubmitError");
    await trigger();

    try {
      await createClues(formData.cluesList);
      handleClose();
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
      <Modal
        opened
        onClose={handleClose}
        size="lg"
        title={<CluesDialogTitle />}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          {onSubmitError && <TryAgainAlert message={onSubmitError.message} />}
          <CluesDialogSubtitle />
          <CreateCluesDialogContent />
          <Group justify="flex-end" mt="md">
            <Button type="button" variant="subtle" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="subtle"
              disabled={!isValid || loading}
              loading={loading}
            >
              Create
            </Button>
          </Group>
        </form>
      </Modal>
    </FormProvider>
  );
};
