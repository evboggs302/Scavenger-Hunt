import { Modal, Text } from "@mantine/core";
import { FormProvider, type SubmitHandler, useForm } from "react-hook-form";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { useUpdateTeamMutation } from "@features/teams/hooks/useUpdateTeamMutation";
import { TeamDialogContent } from "./TeamDialogContent";
import { UpdateTeamDialogActions } from "./UpdateTeamDialogActions";
import {
  type UpdateTeamFormSchemaType,
  useUpdateTeamResolver,
} from "@features/teams/hooks/useUpdateTeamResolver";
import type { Team } from "@generated/graphql";
import { LogUtility } from "@lib/utils/LogUtility";

type UpdateDialogProps = {
  team_id: string;
  team: Pick<Team, "members" | "device_number">;
  handleClose: () => void;
};

export const UpdateTeamsDialog = ({
  team,
  team_id,
  handleClose,
}: UpdateDialogProps) => {
  const [resolver] = useUpdateTeamResolver();
  const [updateTeam] = useUpdateTeamMutation();

  const methods = useForm<UpdateTeamFormSchemaType>({
    mode: "all",
    resolver,
    defaultValues: {
      team: {
        members: team.members.join(", "),
        device_number: team.device_number,
      },
    },
  });

  const {
    reset,
    trigger,
    clearErrors,
    handleSubmit,
    formState: {
      errors: { onSubmitError },
    },
  } = methods;

  const onSubmit: SubmitHandler<UpdateTeamFormSchemaType> = async ({
    team,
  }) => {
    clearErrors("onSubmitError");
    await trigger();

    try {
      await updateTeam({
        team_id,
        members: team.members.split(",").map((s) => s.trim()),
        device_number: team.device_number,
      });

      handleClose();
      reset();
    } catch (error) {
      LogUtility.error(error);
    }
  };

  return (
    <FormProvider {...methods}>
      <Modal
        opened
        onClose={handleClose}
        size="lg"
        title={<span data-testid="update-team-title">Update team</span>}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          {onSubmitError && <TryAgainAlert message={onSubmitError.message} />}
          <Text>Please provide the new information for the team.</Text>
          <TeamDialogContent />
          <UpdateTeamDialogActions
            defaultValue={team}
            handleClose={handleClose}
          />
        </form>
      </Modal>
    </FormProvider>
  );
};
