import type { PropsWithChildren } from "react";
import {
  ApolloClient,
  ApolloLink,
  HttpLink,
  InMemoryCache,
} from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { getMainDefinition } from "@apollo/client/utilities";
import { webSocketLink } from "./webSocketLink";
import { errorLink } from "./errorLink";
import { authLink } from "./authLink";

const httpLink = new HttpLink({
  uri: `${process.env.SERVER_URL_GQL}`,
  credentials: "include",
  fetch: (uri, options) => {
    const { operationName } = JSON.parse(options?.body as string);
    return fetch(`${uri}?opName=${operationName}`, {
      ...options,
      credentials: "include",
    });
  },
});

const splitLink = ApolloLink.split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === "OperationDefinition" &&
      definition.operation === "subscription"
    );
  },
  webSocketLink,
  httpLink
);

export const client = new ApolloClient({
  link: ApolloLink.from([errorLink, authLink, splitLink]),
  cache: new InMemoryCache(),
  devtools: {
    name: "digital-scavenger-client",
    enabled: process.env.NODE_ENV === "development",
  },
  defaultOptions: {
    watchQuery: {
      fetchPolicy: "cache-and-network",
    },
  },
  clientAwareness: {
    name: "digital-scavenger-client",
  },
});

export const ApolloClientProvider = ({ children }: PropsWithChildren) => (
  <ApolloProvider client={client}>{children}</ApolloProvider>
);
