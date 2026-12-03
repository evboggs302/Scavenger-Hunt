import { HuntModel } from "@models/hunts";
import { ClueModel } from "@models/clues";
import { TeamModel } from "@models/teams";
import {
  FilterSource,
  Hunt,
  Resolvers,
  type ResultsFilters,
} from "@generated/graphql";
import { returnedItems } from "@utils/transforms/returnedItems";
import { createBsonObjectId } from "@utils/transforms/createBsonObjectId";
import {
  throwResolutionError,
  throwServerError,
} from "@utils/apolloErrorHandlers";
import { objectIdConstraint } from "@resolvers/results/resultsFilters";

type WithResultsFilters = {
  resultsFilters?: ResultsFilters[] | null;
};

const idConstraint = (parent: WithResultsFilters, source: FilterSource) => {
  if (!parent.resultsFilters) return {};

  const constraint = objectIdConstraint(parent.resultsFilters, source);
  if (!constraint.active) return {};

  return { _id: { $in: constraint.ids } };
};

const resolver: Resolvers = {
  Query: {
    getHuntsByUserId: async (
      _parent: unknown,
      _args,
      { user },
      { operation: { name } }
    ) => {
      try {
        const hunts = await HuntModel.find({ created_by: user._id })
          .sort({ created_date: 1 })
          .exec();

        return hunts.map(returnedItems);
      } catch (err) {
        return throwServerError({
          message: "Unable to get hunts at this time.",
          location: name?.value,
          err,
        });
      }
    },
    getHunt: async (
      _parent: unknown,
      { id },
      _ctxt,
      { operation: { name } }
    ) => {
      try {
        const hunt = await HuntModel.findById(id).exec();

        if (!hunt) {
          return throwResolutionError({
            location: name?.value,
            message: "Unable to find hunt.",
          });
        }

        return hunt.transformWithTypename();
      } catch (err) {
        return throwServerError({
          message: "Unable to get hunts at the moment",
          location: name?.value,
          err,
        });
      }
    },
    deleteAllHuntsByUser: async (
      _parent: unknown,
      _args,
      { user },
      { operation: { name } }
    ) => {
      try {
        const { deletedCount } = await HuntModel.deleteMany({
          created_by: user._id,
        }).exec();

        // delete clues
        // delete teams
        // delete responses

        return deletedCount > 0;
      } catch (err) {
        return throwServerError({
          message: "Unable to delete hunts at the moment.",
          location: name?.value,
          err,
        });
      }
    },
  },
  Hunt: {
    clues: async (parent: Hunt & WithResultsFilters) => {
      const h_id = createBsonObjectId(parent._id);
      const clues = await ClueModel.find({
        hunt_id: h_id,
        ...idConstraint(parent, FilterSource.Clue),
      })
        .sort({ order_number: 1 })
        .exec();

      if (!parent.resultsFilters) return clues;

      return clues.map((clue) => {
        const payload = {
          ...clue.transformWithTypename(),
          __typename: "CluePayload" as const,
        };
        return Object.assign(payload, {
          resultsFilters: parent.resultsFilters,
        });
      });
    },
    teams: async (parent: Hunt & WithResultsFilters) => {
      const h_id = createBsonObjectId(parent._id);
      const teams = await TeamModel.find({
        hunt_id: h_id,
        ...idConstraint(parent, FilterSource.Team),
      }).exec();

      if (!parent.resultsFilters) return teams;

      return teams.map((team) =>
        Object.assign(team.transformWithTypename(), {
          resultsFilters: parent.resultsFilters,
        })
      );
    },
  },
};

export default { ...resolver };
