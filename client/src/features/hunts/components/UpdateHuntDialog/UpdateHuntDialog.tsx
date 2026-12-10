import { useEffect } from "react";
import { Button, Checkbox, Group, Modal, Text } from "@mantine/core";
import { useUpdateHuntMutation } from "../../hooks/useUpdateHuntMutation";
import {
  type UpdateHuntFormSchema,
  useUpdateHuntResolver,
} from "./useUpdateHuntResolver";
import {
  FormProvider,
  type SubmitHandler,
  useController,
  useForm,
} from "react-hook-form";
import dayjs from "dayjs";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";
import { RecallMessageField } from "@lib/components/HuntDialogs/RecallMessageField";
import { HuntNameField } from "@lib/components/HuntDialogs/HuntNameField";
import { HuntDateTimeField } from "../HuntDateTimeField";
import { startOfTodayValue } from "../huntDateTime";

type UpdateDialogProps = {
  handleClose: () => void;
};

export const UpdateHuntDialog = ({ handleClose }: UpdateDialogProps) => {
  const { hunt } = useHuntFragment();
  const [updateHunt, { loading }] = useUpdateHuntMutation();
  const [resolver] = useUpdateHuntResolver();

  const methods = useForm<UpdateHuntFormSchema>({
    mode: "all",
    resolver,
    defaultValues: {
      name: hunt.name,
      startDate: dayjs(hunt.start_date),
      endDate: dayjs(hunt.end_date),
      multipleDays: dayjs(hunt.end_date).isAfter(dayjs(hunt.start_date)),
    },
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
      dirtyFields,
      errors: { onSubmitError },
    },
  } = methods;

  const { field: startDateField, fieldState: startDateState } = useController({
    name: "startDate",
    control,
  });
  const { field: endDateField, fieldState: endDateState } = useController({
    name: "endDate",
    control,
  });
  const { field: checkbox } = useController({
    name: "multipleDays",
    control,
  });

  useEffect(() => {
    trigger();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changedFieldsWithoutCheckbox = Object.keys(dirtyFields).filter(
    (val) => val !== "multipleDays"
  );
  const submitIsReady = changedFieldsWithoutCheckbox.length > 0 && isValid;

  const onChangeStart = (value: dayjs.Dayjs | null) => {
    if (!value) {
      setError("startDate", { message: "Please select a valid start date." });
      return;
    }
    clearErrors("startDate");
    startDateField.onChange(value);
    endDateField.onChange(value.add(1, "day"));
  };

  const onChangeEnd = (value: dayjs.Dayjs | null) => {
    if (!value) {
      setError("endDate", { message: "Please select a valid end date." });
      return;
    }
    clearErrors("endDate");
    endDateField.onChange(value);
  };

  const onSubmit: SubmitHandler<UpdateHuntFormSchema> = async (formData) => {
    clearErrors("onSubmitError");
    await trigger();

    try {
      await updateHunt(formData);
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
        title={<span data-testid="update-hunt-title">Update Hunt</span>}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          {onSubmitError && <TryAgainAlert message={onSubmitError.message} />}
          <Text>
            To update a hunt, please change one of the below items.
            <br />
            <Text span fs="italic">
              Required fields are marked.
            </Text>
          </Text>
          <HuntNameField mode="update" />
          <HuntDateTimeField
            name={startDateField.name}
            label="Start date"
            testId="update-hunt-start"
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
              data-testid="update-hunt-multiple-days"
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
              name={endDateField.name}
              label="End date"
              testId="update-hunt-end"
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
          <RecallMessageField mode="update" />
          <Group justify="flex-end" mt="md">
            <Button type="button" variant="subtle" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="subtle"
              disabled={!submitIsReady}
              loading={loading}
            >
              Update Hunt
            </Button>
          </Group>
        </form>
      </Modal>
    </FormProvider>
  );
};
