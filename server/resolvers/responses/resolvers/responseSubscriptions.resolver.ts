import { Resolvers, ResponsePayload } from "@generated/graphql";
import { TeamModel } from "@models/teams";
import { createBsonObjectId } from "@utils/transforms/createBsonObjectId";
import { withFilter } from "graphql-subscriptions";
import { mongodbPubSub } from "@utils/pubSub";
import { SubscriptionContext } from "@utils/serverSetup/subscriptionContext";
import { assertHuntAccess } from "@utils/authz/assertHuntAccess";

export const RESPONSE_RECEIVED_TOPIC = "RESPONSE_RECEIVED_TOPIC";

const responseReceived = withFilter<
  unknown,
  { hunt_id: string },
  SubscriptionContext
>(
  () => mongodbPubSub.asyncIterator(RESPONSE_RECEIVED_TOPIC),
  async (payload, variables, context) => {
    try {
      await assertHuntAccess(
        variables?.hunt_id,
        context?.user?._id,
        "responseReceived"
      );

      const team_id = createBsonObjectId((payload as ResponsePayload).team_id);
      const team = await TeamModel.findOne<{
        hunt_id: ReturnType<typeof createBsonObjectId>;
      }>(
        {
          _id: team_id,
        },
        "hunt_id"
      ).exec();

      if (!team?.hunt_id || !variables?.hunt_id) return false;

      return createBsonObjectId(String(team.hunt_id)).equals(
        createBsonObjectId(variables.hunt_id)
      );
    } catch {
      return false;
    }
  }
);

const resolver: Resolvers = {
  Subscription: {
    responseReceived: {
      subscribe: async (_parent, args, context, info) => {
        await assertHuntAccess(
          args.hunt_id,
          context.user?._id,
          info.operation.name?.value
        );

        return responseReceived(_parent, args, context, info);
      },
    },
  },
};

export default { ...resolver };
