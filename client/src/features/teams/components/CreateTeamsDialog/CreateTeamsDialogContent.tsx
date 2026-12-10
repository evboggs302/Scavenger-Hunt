import { useCallback, useEffect } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { FieldWrapper } from "@lib/components/Form/FieldWrapper";
import { useScrollShadow } from "@lib/hooks/useScrollShadow";
import { Box, Button } from "@mantine/core";
import { CreateTeamFields } from "./CreateTeamFields";

export const CreateTeamsDialogContent = () => {
  const { ref } = useScrollShadow<HTMLDivElement>();
  const {
    setFocus,
    formState: { isSubmitting, isValid },
  } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    name: "teams",
  });

  const addAnother = useCallback(() => {
    append({ members: "", device_number: "" });
    setFocus(`teams[${fields.length - 1}]`, { shouldSelect: true });
  }, [append, fields.length, setFocus]);

  useEffect(() => {
    if (fields.length === 0) {
      addAnother();
    }
  }, [addAnother, fields]);

  const hasMultiple = fields ? fields.length > 1 : false;

  return (
    <FieldWrapper>
      <Box ref={ref} style={{ maxHeight: 320, overflowY: "auto" }}>
        {fields.map(({ id }, index) => (
          <CreateTeamFields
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
        Add another team
      </Button>
    </FieldWrapper>
  );
};
