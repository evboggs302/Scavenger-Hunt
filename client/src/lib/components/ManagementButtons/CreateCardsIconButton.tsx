import { ActionIcon, Tooltip } from "@mantine/core";
import { IconPlaylistAdd } from "@tabler/icons-react";

type CreateCardsProps = {
  onClick: () => void;
  tooltipText?: string;
};

export const CreateCardsIconButton = ({
  onClick,
  tooltipText,
}: CreateCardsProps) => {
  return (
    <Tooltip label={tooltipText || "Create new"}>
      <ActionIcon
        aria-label="create-cards-icon-button"
        onClick={onClick}
        variant="subtle"
        style={{ marginRight: 6 }}
      >
        <IconPlaylistAdd size={22} />
      </ActionIcon>
    </Tooltip>
  );
};
