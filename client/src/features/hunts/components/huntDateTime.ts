import dayjs, { type Dayjs } from "dayjs";

export const HUNT_DATE_TIME_LABEL_FORMAT = "MM/DD/YYYY hh:mm A";

export const toPickerValue = (value?: Dayjs | null) =>
  value && value.isValid() ? value.format("YYYY-MM-DD HH:mm:ss") : null;

export const fromPickerValue = (value: string | null) => {
  if (!value) return null;
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed : null;
};

export const startOfTodayValue = () =>
  dayjs().startOf("day").format("YYYY-MM-DD");
