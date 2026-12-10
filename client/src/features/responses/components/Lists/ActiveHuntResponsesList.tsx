import { VirtuosoGrid } from "react-virtuoso";
import { Box } from "@mantine/core";
import { useResponsesSubscription } from "../../hooks/useResponsesSubscription";
import { ResponseCard } from "../ResponseCard";
import { CardList } from "@lib/components/Cards/CardList";

export const ActiveHuntResponsesList = () => {
  const { accumulatedData, error } = useResponsesSubscription();

  if (error) {
    /**
     * @todo Create ERROR MESSAGE COMPONENT
     */
    return <></>;
  }

  return (
    <Box
      data-testid="active-responses-list"
      style={{
        display: "flex",
        height: "100%",
        width: "100%",
      }}
    >
      <VirtuosoGrid
        style={{ height: "100%", width: "100%", overflow: "auto" }}
        data={accumulatedData}
        components={{
          List: CardList,
        }}
        itemContent={(_, item) => (
          <ResponseCard key={item._id} response={item} />
        )}
      />
    </Box>
  );
};
