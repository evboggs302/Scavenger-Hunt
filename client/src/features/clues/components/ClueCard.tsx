import { useCallback, useState } from "react";
import { Box, Button, Card, Group, Text } from "@mantine/core";
import { IconGripVertical } from "@tabler/icons-react";
import type { CluePayload } from "@generated/graphql";
import { useDeleteSingleClueMutation } from "../hooks/useDeleteSingleClueMutation";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";
import { EditClueDialog } from "./EditClues/EditClueDialog";
import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";

type ClueCardProps = { clue: CluePayload };

/**
 * @todo Implement clue media via ClueMedia component
 */
export const ClueCard = ({
  clue: { _id, order_number, description },
}: ClueCardProps) => {
  const { hunt } = useHuntFragment();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [deleteClue, { loading: deleteLoading }] =
    useDeleteSingleClueMutation();

  const activeHunt = !!hunt.is_active;

  const {
    attributes,
    listeners,
    isDragging,
    isSorting,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: _id,
    disabled: activeHunt,
    animateLayoutChanges: () => true,
    data: {
      type: "clue",
    },
  });

  const toggleDialogOpen = useCallback(
    () => setIsEditDialogOpen((val) => !val),
    []
  );

  const handleDelete = useCallback(async () => {
    try {
      await deleteClue(_id);
    } catch {
      throw Error("Unable to delete clue.");
    }
  }, [_id, deleteClue]);

  const cursor = !activeHunt ? (isDragging ? "grabbing" : "grab") : "default";

  return (
    <>
      <Card
        id={_id}
        withBorder
        shadow="sm"
        padding="md"
        data-testid="clue-card"
        style={{
          width: 380,
          maxWidth: "100%",
          boxSizing: "border-box",
          margin: 0,
          transition,
          transform: CSS.Translate.toString(transform),
          position: isDragging ? "relative" : "inherit",
          zIndex: isDragging ? 1000 : 0,
        }}
        {...attributes}
      >
        <Box
          data-testid="clue-card-draggable"
          ref={setNodeRef}
          style={{ cursor }}
          {...listeners}
        >
          <Group
            justify="flex-end"
            style={{ display: hunt.is_active ? "none" : undefined }}
          >
            <IconGripVertical size={20} />
          </Group>

          <Text fw={500}>
            <strong>{order_number}</strong>. {description}
          </Text>
          <Text
            size="sm"
            c="dimmed"
            fs="italic"
            style={{ overflowWrap: "anywhere" }}
          >
            {_id}
          </Text>
        </Box>
        {!activeHunt && (
          <Group
            gap="xs"
            mt="sm"
            style={{ display: deleteLoading ? "none" : undefined }}
          >
            <Button
              type="button"
              variant="subtle"
              size="compact-sm"
              onClick={handleDelete}
              disabled={deleteLoading || isSorting}
            >
              Delete
            </Button>
            <Button
              type="button"
              variant="subtle"
              size="compact-sm"
              onClick={toggleDialogOpen}
              disabled={deleteLoading || isSorting}
            >
              Edit
            </Button>
          </Group>
        )}
      </Card>
      {isEditDialogOpen && (
        <EditClueDialog
          clue_id={_id}
          description={description}
          handleClose={toggleDialogOpen}
        />
      )}
    </>
  );
};
