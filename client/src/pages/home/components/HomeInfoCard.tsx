import { Box, Card, Image, Text, Title } from "@mantine/core";

export type HomeInfoCardProps = {
  content: string;
  mediaLocation: "start" | "end";
  title: string;
};

const CardImage = () => (
  <Image
    h={194}
    w={194}
    fit="cover"
    src="/static/images/cards/paella.jpg"
    alt="Paella dish"
  />
);

export const HomeInfoCard = ({
  content,
  mediaLocation,
  title,
}: HomeInfoCardProps) => {
  return (
    <Card
      data-testid="home-info-card"
      withBorder
      padding="md"
      radius="md"
      w="95%"
      miw={350}
      mx="auto"
      my="38px"
      display="flex"
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "stretch",
      }}
    >
      {mediaLocation === "start" && <CardImage />}
      <Box flex={1} p="md">
        <Title order={4}>{title}</Title>
        <Text size="lg" c="dimmed" mt="xs">
          {content}
        </Text>
      </Box>
      {mediaLocation === "end" && <CardImage />}
    </Card>
  );
};
