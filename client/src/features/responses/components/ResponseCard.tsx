import { useCallback } from "react";
import { Button, Card, Group, Image, Text } from "@mantine/core";
import type { ResponsePayload } from "@generated/graphql";
import { useMarkResponseCorrectMutation } from "../hooks/useMarkResponseCorrectMutation";
import { useClueContext } from "@lib/context/ClueContext";
import { useHuntContext } from "@lib/context/HuntContext";
import dayjs from "dayjs";

type ResponseCardProps = { response: ResponsePayload };

export const ResponseCard = ({
  response: { _id, clue_id, correct, time_received, team_id, image, content },
}: ResponseCardProps) => {
  const { data: huntData } = useHuntContext();
  const { data: clueData } = useClueContext();
  const [markResponseCorrect] = useMarkResponseCorrectMutation();

  const team = huntData?.hunt.teams?.find((tm) => tm._id === team_id);
  const clue = clueData?.clues.find((clue) => clue?._id === clue_id);

  const handleMarkCorrect = useCallback(async () => {
    try {
      await markResponseCorrect(_id);
    } catch {
      throw Error();
    }
  }, [_id, markResponseCorrect]);

  return (
    <Card
      withBorder
      style={{
        width: 360,
        maxWidth: "100%",
        boxSizing: "border-box",
        margin: 0,
      }}
    >
      {image &&
        image.map((img) => (
          <Card.Section key={img}>
            <Image src={img} h={140} alt="" />
          </Card.Section>
        ))}
      <Text size="sm" fw={500} mb="xs">
        {clue?.description}
      </Text>
      {content && (
        <Text mb="xs" c="dimmed">
          Response: {content}
        </Text>
      )}
      <Text size="sm" mb="xs">
        Time received:{" "}
        <i>{dayjs(time_received).format("h:mm:ss A, MMM D, YYYY")}</i>
      </Text>
      <Text size="sm" mb="xs">
        Is correct: <i>{`${correct ? "TRUE" : "FALSE"}`}</i>
      </Text>
      <Text size="sm" mb="xs">
        Team: <i>{team?.members.join(", ")}</i>
      </Text>
      <Text size="sm">
        ID: <i>{_id}</i>
      </Text>
      {huntData?.hunt.is_active && !correct && (
        <Group gap="xs" mt="sm">
          <Button size="xs" onClick={handleMarkCorrect}>
            Mark correct
          </Button>
          <Button size="xs" disabled>
            Send hint
          </Button>
        </Group>
      )}
    </Card>
  );
};
