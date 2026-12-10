import type { UpdateTeamFormSchemaType } from "@features/teams/hooks/useUpdateTeamResolver";
import { useFormValues } from "@lib/hooks/useFormValues";
import { Button, Group } from "@mantine/core";
import { useFormContext } from "react-hook-form";

export const UpdateTeamDialogActions = ({
  defaultValue,
  handleClose,
}: {
  defaultValue: {
    members: string[];
    device_number: string;
  };
  handleClose: () => void;
}) => {
  const { team } = useFormValues<UpdateTeamFormSchemaType>();
  const {
    reset,
    formState: { isSubmitting, isValid },
  } = useFormContext<UpdateTeamFormSchemaType>();

  const splitMembers = team.members.split(",");
  const identicalTeams =
    splitMembers.length === defaultValue.members.length &&
    splitMembers
      .map((str) => str.trim())
      .every((val) =>
        defaultValue.members.map((str) => str.trim()).includes(val)
      );

  const valuesChanged =
    !identicalTeams || team.device_number !== defaultValue.device_number;

  const isSaveDisabled = !isValid || isSubmitting || !valuesChanged;

  return (
    <Group justify="flex-end" mt="md">
      <Button
        type="button"
        variant="subtle"
        disabled={isSubmitting}
        onClick={handleClose}
      >
        Cancel
      </Button>
      <Button
        type="button"
        variant="outline"
        disabled={isSubmitting || !valuesChanged}
        onClick={() => reset()}
      >
        Reset
      </Button>
      <Button
        type="submit"
        color="blue"
        disabled={isSaveDisabled}
        loading={isSubmitting}
      >
        Save
      </Button>
    </Group>
  );
};
