import { HttpResponse, graphql } from "msw";
import { RegisterUserDocument } from "@generated/graphql";
import { hexadecimalStr } from "@msw/utils/createHexadecimal";

export const registerMock = graphql.mutation(RegisterUserDocument, () => {
  const _id = hexadecimalStr();

  return HttpResponse.json({
    data: {
      registerUser: {
        __typename: "AuthPayload" as const,
        _id,
        success: true,
      },
    },
  });
});
