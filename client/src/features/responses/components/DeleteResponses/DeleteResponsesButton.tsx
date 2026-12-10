import { useCallback, useState } from "react";
import { Button } from "@mantine/core";
import { IconPencil } from "@tabler/icons-react";
import { DeleteResponsesDialog } from "./DeleteResponsesDialog";
import { ManagementButtonsContainer } from "@lib/components/ManagementButtons/ManagementButtonsContainer";

export const DeleteResponsesButton = () => {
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
        color="red"
        leftSection={<IconPencil size={18} />}
      >
        Delete Responses
      </Button>
      {isOpen && <DeleteResponsesDialog handleClose={handleClose} />}
    </ManagementButtonsContainer>
  );
};
