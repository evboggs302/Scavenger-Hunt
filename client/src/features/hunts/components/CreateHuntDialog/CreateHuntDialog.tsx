import { Button, Checkbox, Group, Modal, Text } from "@mantine/core";
import { useCreateHuntMutation } from "@features/hunts/hooks/useCreateHuntMutation";
import {
  type CreateHuntFormSchema,
  useCreateHuntResolver,
} from "./useCreateHuntResolver";
import {
  FormProvider,
  type SubmitHandler,
  useController,
  useForm,
} from "react-hook-form";
import dayjs from "dayjs";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { HuntNameField } from "@lib/components/HuntDialogs/HuntNameField";
import { RecallMessageField } from "@lib/components/HuntDialogs/RecallMessageField";
import { HuntDateTimeField } from "../HuntDateTimeField";
import { startOfTodayValue } from "../huntDateTime";

type CreateDialogProps = {
  handleClose: () => void;
};

export const CreateHuntDialog = ({ handleClose }: CreateDialogProps) => {
  const [createHunt, { loading }] = useCreateHuntMutation();
  const [resolver] = useCreateHuntResolver();

  const methods = useForm<CreateHuntFormSchema>({
    mode: "onTouched",
    resolver,
  });

  const {
    reset,
    control,
    trigger,
    setError,
    clearErrors,
    handleSubmit,
    formState: {
      isValid,
      errors: { onSubmitError },
    },
  } = methods;

  const { field: startDateField, fieldState: startDateState } = useController({
    name: "startDate",
    control,
    defaultValue: dayjs(),
  });
  const { field: endDateField, fieldState: endDateState } = useController({
    name: "endDate",
    control,
    defaultValue: startDateField.value.add(1, "day"),
  });
  const { field: checkbox } = useController({
    name: "multipleDays",
    control,
    defaultValue: false,
  });

  const onChangeStart = (value: dayjs.Dayjs | null) => {
    if (!value) {
      setError("startDate", { message: "Please select a valid date." });
      return;
    }
    clearErrors("startDate");
    startDateField.onChange(value);
    endDateField.onChange(value.add(1, "day"));
  };

  const onChangeEnd = (value: dayjs.Dayjs | null) => {
    if (!value) {
      setError("endDate", { message: "Please select a valid date." });
      return;
    }
    clearErrors("endDate");
    endDateField.onChange(value);
  };

  const onSubmit: SubmitHandler<CreateHuntFormSchema> = async (formData) => {
    clearErrors("onSubmitError");
    await trigger();

    try {
      await createHunt(formData);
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
        withCloseButton={false}
        size="lg"
        title={<span data-testid="create-hunt-title">Create New Hunt</span>}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          {onSubmitError && <TryAgainAlert message={onSubmitError.message} />}
          <Text>
            To create a new hunt, please provide the below information.
            <br />
            <Text span fs="italic">
              Required fields are marked.
            </Text>
          </Text>
          <HuntNameField mode="create" />
          <HuntDateTimeField
            required
            name={startDateField.name}
            label="Start date"
            testId="create-hunt-start"
            value={startDateField.value}
            error={startDateState.error?.message}
            minDate={startOfTodayValue()}
            inputRef={startDateField.ref}
            onBlur={startDateField.onBlur}
            onChange={onChangeStart}
          />
          <Group my={14} align="center">
            <Checkbox
              label="This hunt spans multiple days."
              data-testid="create-hunt-multiple-days"
              name={checkbox.name}
              ref={checkbox.ref}
              checked={checkbox.value === true}
              onBlur={checkbox.onBlur}
              onChange={(event) =>
                checkbox.onChange(event.currentTarget.checked)
              }
            />
          </Group>
          {checkbox.value === true && (
            <HuntDateTimeField
              required
              name={endDateField.name}
              label="End date"
              testId="create-hunt-end"
              value={endDateField.value}
              error={endDateState.error?.message}
              disabled={!!startDateState.error}
              minDate={startOfTodayValue()}
              excludeDate={(date) =>
                dayjs(date).isBefore(startDateField.value, "day")
              }
              inputRef={endDateField.ref}
              onBlur={endDateField.onBlur}
              onChange={onChangeEnd}
            />
          )}
          <RecallMessageField mode="create" />
          <Group justify="flex-end" mt="md">
            <Button type="button" variant="subtle" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="subtle"
              disabled={!isValid}
              loading={loading}
            >
              Create Hunt
            </Button>
          </Group>
        </form>
      </Modal>
    </FormProvider>
  );
};
