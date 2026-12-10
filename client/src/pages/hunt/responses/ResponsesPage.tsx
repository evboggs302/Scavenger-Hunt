import { Box } from "@mantine/core";
import { ManagementButtonsContainer } from "@lib/components/ManagementButtons/ManagementButtonsContainer";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";
import { ActiveHuntResponsesList } from "@features/responses/components/Lists/ActiveHuntResponsesList";
import { InactiveHuntResponsesList } from "@features/responses/components/Lists/InactiveHuntResponsesList";
import { DeleteResponsesButton } from "@features/responses/components/DeleteResponses/DeleteResponsesButton";

export const ResponsesPage = () => {
  const { hunt } = useHuntFragment();

  return (
    <Box
      h="100%"
      mih={0}
      display="flex"
      style={{ flexDirection: "column", minHeight: 0 }}
    >
      {hunt.is_active && (
        <Box flex={1} mih={0} style={{ minHeight: 0 }}>
          <ActiveHuntResponsesList />
        </Box>
      )}
      {!hunt.is_active && (
        <>
          <ManagementButtonsContainer>
            <DeleteResponsesButton />
          </ManagementButtonsContainer>
          <Box flex={1} mih={0} style={{ minHeight: 0 }}>
            <InactiveHuntResponsesList />
          </Box>
        </>
      )}
    </Box>
  );
};
