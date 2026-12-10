import { useCallback } from "react";
import { ActionIcon, Group, Textarea, TextInput } from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";
import { useController, type UseFieldArrayRemove } from "react-hook-form";
import { FieldWrapper } from "@lib/components/Form/FieldWrapper";

type CreateTeamFieldsProps = {
  fieldId: string;
  hasMultiple: boolean;
  index: number;
  remove: UseFieldArrayRemove;
};

export const CreateTeamFields: React.FC<CreateTeamFieldsProps> = ({
  fieldId,
  hasMultiple,
  index,
  remove,
}) => {
  const { field: membersField, fieldState: membersFieldState } = useController({
    name: `teams[${index}].members`,
    defaultValue: "",
  });

  const { field: deviceField, fieldState: deviceFieldState } = useController({
    name: `teams[${index}].device_number`,
    defaultValue: "",
  });

  const removeFromArray = useCallback(() => remove(index), [index, remove]);

  return (
    <Group
      key={fieldId}
      data-testid="team-info-container"
      align="center"
      justify="space-between"
      wrap="nowrap"
      gap="xs"
      m={5}
    >
      <FieldWrapper sx={{ width: "100%" }}>
        <Textarea
          {...membersField}
          label={
            <>
              Team members <i>(separated by a comma)</i>
            </>
          }
          withAsterisk
          placeholder={`ie. 'Johnny, Sarah, Adam, Brittney'`}
          error={membersFieldState.error?.message}
          attributes={{
            input: {
              "data-testid": `create-team-members-${index}`,
            },
          }}
        />
        <TextInput
          {...deviceField}
          label="Cell phone number"
          withAsterisk
          placeholder={`ie. +1-234-555-5678 or 2105551234`}
          error={deviceFieldState.error?.message}
          attributes={{
            input: {
              "data-testid": `create-team-device-number-${index}`,
            },
          }}
        />
      </FieldWrapper>
      {hasMultiple && (
        <ActionIcon
          type="button"
          variant="subtle"
          aria-label="Remove team"
          onClick={removeFromArray}
        >
          <IconTrash size={18} />
        </ActionIcon>
      )}
    </Group>
  );
};
