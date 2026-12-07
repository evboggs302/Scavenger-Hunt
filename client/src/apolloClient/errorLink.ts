import { CombinedGraphQLErrors } from "@apollo/client/errors";
import { ErrorLink } from "@apollo/client/link/error";

export const errorLink = new ErrorLink(({ error }) => {
  if (CombinedGraphQLErrors.is(error)) {
    error.errors.forEach(({ message, path }) =>
      console.log(`[GraphQL error]: Message: ${message}; Path: ${path}`)
    );
  } else if (error) {
    console.log(`[Network error]: ${error.message}`);
  }
});
