import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { createClient } from "graphql-ws";

const wsClient = createClient({
  url: `${process.env.SERVER_URL_SUBSCRIPTION}`,
});

/** Close the current socket so the next subscription handshakes with the latest cookie. */
export const restartWebSocket = () => {
  wsClient.terminate();
};

export const webSocketLink = new GraphQLWsLink(wsClient);
