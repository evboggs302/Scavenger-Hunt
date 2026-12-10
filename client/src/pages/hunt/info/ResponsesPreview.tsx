import { Box, Skeleton, Text } from "@mantine/core";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { PreviewCard } from "@lib/components/Cards/PreviewCard";
import { useResponseCount } from "@features/responses/hooks/useResponseCount";

export const ResponsesPreview = () => {
  const { count, loading, error } = useResponseCount();
  const hasResponses = count !== 0;

  if (loading) {
    return <Skeleton width={210} height={60} radius={0} />;
  }

  if (error) {
    return <TryAgainAlert />;
  }

  return (
    <PreviewCard
      location="responses"
      isLocationDisabled={loading || !hasResponses}
    >
      <Box style={{ minWidth: 650 }}>
        <Text component="h3" size="xl" fw={700}>
          {count}
        </Text>
        <Text fs="italic">Responses received </Text>
      </Box>
    </PreviewCard>
  );
};
