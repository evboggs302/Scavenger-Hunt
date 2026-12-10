import { useCallback, useState } from "react";
import { Button } from "@mantine/core";
import { IconEdit } from "@tabler/icons-react";
import { ManagementButtonsContainer } from "@lib/components/ManagementButtons/ManagementButtonsContainer";
import { UpdateHuntDialog } from "./UpdateHuntDialog";

export const UpdateHuntButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClickOpen = useCallback(() => {
    setIsOpen(true);
  }, [setIsOpen]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, [setIsOpen]);

  return (
    <ManagementButtonsContainer>
      <Button
        onClick={handleClickOpen}
        variant="outline"
        leftSection={<IconEdit size={18} />}
      >
        Edit details
      </Button>
      {isOpen && <UpdateHuntDialog handleClose={handleClose} />}
    </ManagementButtonsContainer>
  );
};
