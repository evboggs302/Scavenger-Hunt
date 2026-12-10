import { useCallback } from "react";
import { useController, type UseFieldArrayRemove } from "react-hook-form";
import { ActionIcon, Group, Textarea } from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";

type MultiDescriptionFieldProps = {
  fieldId: string;
  hasMultiple: boolean;
  index: number;
  remove: UseFieldArrayRemove;
};

export const ClueDescriptionField = ({
  fieldId,
  hasMultiple,
  index,
  remove,
}: MultiDescriptionFieldProps) => {
  const { field, fieldState } = useController({
    name: `cluesList[${index}]`,
  });

  const removeFromArray = useCallback(() => remove(index), [index, remove]);

  return (
    <Group key={fieldId} align="center" wrap="nowrap" gap="xs" mx={5} my={10}>
      <Textarea
        {...field}
        placeholder={`ie. "Who was the first President?"`}
        error={fieldState.error?.message}
        maxLength={256}
        style={{ flex: 1 }}
        attributes={{
          input: {
            "data-testid": `create-description-${index}`,
          },
        }}
      />
      {hasMultiple && (
        <ActionIcon
          type="button"
          variant="subtle"
          aria-label="Remove clue"
          onClick={removeFromArray}
        >
          <IconTrash size={18} />
        </ActionIcon>
      )}
    </Group>
  );
};
