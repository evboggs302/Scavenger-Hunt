import { useController } from "react-hook-form";
import { FieldWrapper } from "@lib/components/Form/FieldWrapper";
import { Textarea, TextInput } from "@mantine/core";

export const TeamDialogContent = () => {
  const { field: membersField, fieldState: membersState } = useController({
    name: "team.members",
    defaultValue: "",
  });
  const { field: deviceNumber, fieldState: deviceNumberState } = useController({
    name: "team.device_number",
    defaultValue: "",
  });

  return (
    <>
      <FieldWrapper>
        <Textarea
          {...membersField}
          label={
            <>
              Team members <i>(separated by a comma)</i>
            </>
          }
          withAsterisk
          placeholder={`ie. 'Johnny, Sarah, Adam, Brittney'`}
          error={membersState.error?.message}
          attributes={{
            input: {
              "data-testid": "create-team-members-0",
            },
          }}
        />
      </FieldWrapper>
      <FieldWrapper>
        <TextInput
          {...deviceNumber}
          label="Cell phone number"
          withAsterisk
          placeholder={`ie. +1-234-555-5678 or 2105551234`}
          error={deviceNumberState.error?.message}
          attributes={{
            input: {
              "data-testid": "create-team-device-number-0",
            },
          }}
        />
      </FieldWrapper>
    </>
  );
};
