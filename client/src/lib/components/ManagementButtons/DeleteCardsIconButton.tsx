import { ActionIcon, Tooltip } from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";

type DeleteCardsProps = {
  onClick: () => void;
  tooltipText?: string;
};

export const DeleteCardsIconButton = ({
  onClick,
  tooltipText,
}: DeleteCardsProps) => {
  return (
    <Tooltip label={tooltipText || "Delete"}>
      <ActionIcon
        aria-label="delete-cards-icon-button"
        onClick={onClick}
        color="red"
        variant="subtle"
      >
        <IconTrash size={22} />
      </ActionIcon>
    </Tooltip>
  );
};
