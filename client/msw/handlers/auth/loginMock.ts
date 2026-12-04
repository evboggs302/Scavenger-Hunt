import { HttpResponse, graphql } from "msw";
import { LoginUserDocument } from "@generated/graphql";
import { hexadecimalStr } from "@msw/utils/createHexadecimal";

export const loginMock = graphql.mutation(LoginUserDocument, () => {
  const _id = hexadecimalStr();

  return HttpResponse.json({
    data: {
      login: {
        __typename: "AuthPayload" as const,
        _id,
        success: true,
      },
    },
  });
});
