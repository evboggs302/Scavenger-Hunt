import type { Ref } from "react";
import { DateTimePicker } from "@mantine/dates";
import type { Dayjs } from "dayjs";
import { FieldWrapper } from "@lib/components/Form/FieldWrapper";
import {
  HUNT_DATE_TIME_LABEL_FORMAT,
  fromPickerValue,
  toPickerValue,
} from "./huntDateTime";

type HuntDateTimeFieldProps = {
  name: string;
  label: string;
  testId: string;
  value?: Dayjs | null;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  minDate?: string;
  excludeDate?: (date: string) => boolean;
  inputRef?: Ref<HTMLButtonElement>;
  onBlur?: () => void;
  onChange: (value: Dayjs | null) => void;
};

export const HuntDateTimeField = ({
  name,
  label,
  testId,
  value,
  error,
  required,
  disabled,
  minDate,
  excludeDate,
  inputRef,
  onBlur,
  onChange,
}: HuntDateTimeFieldProps) => {
  return (
    <FieldWrapper>
      <DateTimePicker
        name={name}
        label={label}
        required={required}
        disabled={disabled}
        minDate={minDate}
        excludeDate={excludeDate}
        value={toPickerValue(value)}
        valueFormat={HUNT_DATE_TIME_LABEL_FORMAT}
        timePickerProps={{ format: "12h" }}
        popoverProps={{ withinPortal: false }}
        error={error}
        ref={inputRef}
        onBlur={onBlur}
        data-testid={testId}
        w="100%"
        onChange={(next) => onChange(fromPickerValue(next))}
      />
    </FieldWrapper>
  );
};
