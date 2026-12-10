import { Input, TextInput, Tooltip } from "@mantine/core";
import { IconInfoCircle } from "@tabler/icons-react";
import { useController, useFormContext } from "react-hook-form";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";
import type { BaseHuntFormSchema } from "@lib/model/baseHuntSchema";
import { FieldWrapper } from "../Form/FieldWrapper";

type RecallMessageFieldProps = {
  mode: "create" | "update";
};

const RECALL_TOOLTIP =
  'The message to be sent to teams at the end of your event. The default value is "You\'ve completed your hunt."';

export const RecallMessageField = ({ mode }: RecallMessageFieldProps) => {
  const { hunt } = useHuntFragment();
  const { control } = useFormContext<BaseHuntFormSchema>();
  const { field, fieldState } = useController({
    name: "recallMessage",
    control,
    defaultValue: mode === "create" ? "" : hunt.recall_message || "",
  });

  return (
    <FieldWrapper>
      <Input.Label data-testid={`${mode}-hunt-recall-label`}>
        Recall message
        <Tooltip label={RECALL_TOOLTIP} position="right" multiline w={280}>
          <span
            style={{
              display: "inline-flex",
              verticalAlign: "middle",
              marginLeft: 4,
            }}
          >
            <IconInfoCircle size={16} />
          </span>
        </Tooltip>
      </Input.Label>
      <TextInput
        {...field}
        data-testid={`${mode}-hunt-recall-message`}
        placeholder={`eg. "Make your way back to the starting location."`}
        error={fieldState.error?.message}
      />
    </FieldWrapper>
  );
};
