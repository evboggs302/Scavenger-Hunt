import { useCallback, useState } from "react";
import { ActionIcon, Button } from "@mantine/core";
import { IconPlus, IconSquarePlus } from "@tabler/icons-react";
import { CreateHuntDialog } from "./CreateHuntDialog";

type CreateHuntButtonProps = {
  variant?: "small" | "normal";
};

export const CreateHuntButton = ({
  variant = "normal",
}: CreateHuntButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClickOpen = useCallback(() => {
    setIsOpen(true);
  }, [setIsOpen]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, [setIsOpen]);

  return (
    <>
      {variant === "normal" && (
        <Button
          variant="filled"
          leftSection={<IconPlus size={18} />}
          onClick={handleClickOpen}
        >
          New hunt
        </Button>
      )}
      {variant === "small" && (
        <ActionIcon
          variant="subtle"
          aria-label="New hunt"
          onClick={handleClickOpen}
        >
          <IconSquarePlus size={22} />
        </ActionIcon>
      )}
      {isOpen && <CreateHuntDialog handleClose={handleClose} />}
    </>
  );
};
