import { faker } from "@faker-js/faker";
import { ResponsePayload } from "@generated/graphql";
import dayjs from "dayjs";
import { hexadecimalStr } from "./createHexadecimal";

faker.seed(42);

export const generateResponses = (
  number: number = 1,
  clue_id: string = hexadecimalStr(),
  team_id: string = hexadecimalStr()
) => {
  const responses: ResponsePayload[] = [];
  for (let i = 0; i < number; i++) {
    responses.push({
      __typename: "ResponsePayload" as const,
      _id: hexadecimalStr(),
      team_id,
      clue_id,
      time_received: faker.date.recent({ days: 3 }).toISOString(),
      correct: faker.datatype.boolean(),
      hint_sent: faker.datatype.boolean(),
      content: faker.lorem.words(),
      image: [faker.image.urlLoremFlickr()],
    });
  }

  return responses.sort((a, b) =>
    dayjs(a.time_received).isAfter(dayjs(b.time_received)) ? 1 : -1
  );
};
