import { useCallback, useEffect } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Box, Button } from "@mantine/core";
import { FieldWrapper } from "@lib/components/Form/FieldWrapper";
import { ClueDescriptionField } from "./ClueDescriptionField";
import { useScrollShadow } from "@lib/hooks/useScrollShadow";

export const CreateCluesDialogContent = () => {
  const { ref } = useScrollShadow<HTMLDivElement>();
  const {
    setFocus,
    formState: { isValid, isSubmitting },
  } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    name: "cluesList",
  });

  const addAnother = useCallback(() => {
    append("");
    setFocus(`cluesList[${fields.length}]`, { shouldSelect: true });
  }, [append, fields.length, setFocus]);

  useEffect(() => {
    if (fields.length === 0) {
      addAnother();
    }
  }, [addAnother, fields]);

  const hasMultiple = fields ? fields.length > 1 : false;

  return (
    <FieldWrapper>
      <Box ref={ref} style={{ maxHeight: 300, overflowY: "auto" }}>
        {fields.map(({ id }, index) => (
          <ClueDescriptionField
            key={id}
            fieldId={id}
            index={index}
            hasMultiple={hasMultiple}
            remove={remove}
          />
        ))}
      </Box>
      <Button
        type="button"
        variant="subtle"
        disabled={!isValid || isSubmitting}
        onClick={addAnother}
      >
        Add another clue
      </Button>
    </FieldWrapper>
  );
};
