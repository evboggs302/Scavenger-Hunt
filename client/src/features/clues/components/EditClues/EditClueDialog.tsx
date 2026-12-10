import { Button, Group, Modal, Text, Textarea } from "@mantine/core";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { useUpdateClueDescriptionMutation } from "@features/clues/hooks/useUpdateClueDescriptionMutation";
import { FieldWrapper } from "@lib/components/Form/FieldWrapper";
import { type SubmitHandler, useController, useForm } from "react-hook-form";
import {
  type EditClueFormState,
  useEditClueResolver,
} from "@features/clues/hooks/useEditClueResolver";

type DeleteDialogProps = {
  clue_id: string;
  description: string;
  handleClose: () => void;
};

export const EditClueDialog = ({
  clue_id,
  description,
  handleClose,
}: DeleteDialogProps) => {
  const [resolver] = useEditClueResolver();
  const [updateClue, { error, loading }] = useUpdateClueDescriptionMutation();

  const methods = useForm<EditClueFormState>({
    mode: "onTouched",
    resolver,
    defaultValues: {
      description,
    },
  });

  const {
    reset,
    control,
    trigger,
    clearErrors,
    handleSubmit,
    formState: { isValid },
  } = methods;

  const { field, fieldState } = useController({
    name: "description",
    control,
  });

  const isSaveDisabled = !isValid || loading || field.value === description;

  const onSubmit: SubmitHandler<EditClueFormState> = async (formData) => {
    clearErrors("onSubmitError");
    await trigger();

    try {
      await updateClue({ clue_id, description: formData.description });
      handleClose();
    } catch {
      reset();
    }
  };

  return (
    <Modal
      opened
      onClose={handleClose}
      size="lg"
      title={<span data-testid="create-hunt-title">Update clue</span>}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        {error && <TryAgainAlert message={error.message} />}
        <Text>Please provide the new description for the clue.</Text>
        <FieldWrapper>
          <Textarea
            {...field}
            label={
              <>
                Description <i>(5 - 256 characters)</i>
              </>
            }
            withAsterisk
            placeholder={`ie. "Who was the first President?"`}
            error={fieldState.error?.message}
            maxLength={256}
            attributes={{
              input: {
                "data-testid": "update-clue-description",
              },
            }}
          />
        </FieldWrapper>
        <Group justify="space-between" mt="md">
          <Button
            type="button"
            variant="subtle"
            disabled={loading}
            onClick={handleClose}
          >
            Cancel
          </Button>
          <Group gap={4}>
            <Button
              type="button"
              variant="outline"
              disabled={loading || field.value === description}
              onClick={() => reset()}
            >
              Reset
            </Button>
            <Button
              type="submit"
              color="blue"
              disabled={isSaveDisabled}
              loading={loading}
            >
              Save
            </Button>
          </Group>
        </Group>
      </form>
    </Modal>
  );
};
