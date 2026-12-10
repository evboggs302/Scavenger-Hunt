import { Button, Group, Modal } from "@mantine/core";
import { FormProvider, type SubmitHandler, useForm } from "react-hook-form";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import {
  type CreateTeamsFormSchemaType,
  useCreateTeamsResolver,
} from "@features/teams/hooks/useCreateTeamsResolver";
import { useCreateTeamsMutation } from "@features/teams/hooks/useCreateTeamsMutation";
import { TeamsDialogSubtitle } from "./TeamsDialogSubtitle";
import { CreateTeamsDialogContent } from "./CreateTeamsDialogContent";
import { TeamsDialogTitle } from "./TeamsDialogTitle";

type CreateDialogProps = {
  handleClose: () => void;
};

export const CreateTeamsDialog = ({ handleClose }: CreateDialogProps) => {
  const [resolver] = useCreateTeamsResolver();
  const [createTeams] = useCreateTeamsMutation();

  const methods = useForm<CreateTeamsFormSchemaType>({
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
      isSubmitting,
      errors: { onSubmitError },
    },
  } = methods;

  const onSubmit: SubmitHandler<CreateTeamsFormSchemaType> = async (
    formData
  ) => {
    clearErrors("onSubmitError");
    await trigger();

    try {
      await createTeams(formData);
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
        title={<TeamsDialogTitle />}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          {onSubmitError && <TryAgainAlert message={onSubmitError.message} />}
          <TeamsDialogSubtitle />
          <CreateTeamsDialogContent />
          <Group justify="flex-end" mt="md">
            <Button
              type="button"
              variant="subtle"
              disabled={isSubmitting}
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="subtle"
              disabled={!isValid || isSubmitting}
              loading={isSubmitting}
            >
              Create
            </Button>
          </Group>
        </form>
      </Modal>
    </FormProvider>
  );
};
