import { TextInput } from "@mantine/core";
import { useController } from "react-hook-form";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";
import type { BaseHuntFormSchema } from "@lib/model/baseHuntSchema";
import { FieldWrapper } from "../Form/FieldWrapper";

type HuntNameFieldProps = {
  mode: "create" | "update";
};

export const HuntNameField = ({ mode }: HuntNameFieldProps) => {
  const { hunt } = useHuntFragment();
  const { field, fieldState } = useController<BaseHuntFormSchema, "name">({
    name: "name",
    defaultValue: mode === "create" ? "" : hunt.name || "",
  });

  return (
    <FieldWrapper>
      <TextInput
        label="Hunt name"
        {...field}
        data-testid={`${mode}-hunt-name`}
        placeholder={`"Smith family reunion 2020"`}
        error={fieldState.error?.message}
      />
    </FieldWrapper>
  );
};
