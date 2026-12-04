import { Types } from "mongoose";
import { ClueModel } from "@models/clues";
import { HuntModel } from "@models/hunts";
import { ResponseModel } from "@models/responses";
import { TeamModel } from "@models/teams";
import { throwResolutionError } from "@utils/apolloErrorHandlers";
import { createBsonObjectId } from "@utils/transforms/createBsonObjectId";

const HUNT_NOT_FOUND = "Unable to find hunt.";

type IdInput = string | Types.ObjectId | null | undefined;

const denyHuntAccess = (location?: string) =>
  throwResolutionError({
    message: HUNT_NOT_FOUND,
    location,
  });

const toObjectId = (id: string | Types.ObjectId) =>
  id instanceof Types.ObjectId ? id : createBsonObjectId(id);

/**
 * Compare a hunt `created_by` ObjectId with the session user id.
 * Invalid ids are treated as a mismatch.
 */
const sameOwner = (createdBy: unknown, userId: string | Types.ObjectId) => {
  try {
    const ownerId =
      createdBy instanceof Types.ObjectId
        ? createdBy
        : createBsonObjectId(String(createdBy));
    return ownerId.equals(toObjectId(userId));
  } catch {
    return false;
  }
};

/**
 * The caller may only access a hunt they created.
 * A missing hunt and a hunt owned by someone else fail with the same
 * not-found error so existence is not an oracle.
 */
export const assertHuntAccess = async (
  huntId: IdInput,
  userId: IdInput,
  location?: string
) => {
  if (huntId == null || huntId === "" || userId == null || userId === "") {
    return denyHuntAccess(location);
  }

  let objectId: Types.ObjectId;
  try {
    objectId = toObjectId(huntId);
  } catch (err) {
    return throwResolutionError({
      message: HUNT_NOT_FOUND,
      location,
      err,
    });
  }

  const hunt = await HuntModel.findById(objectId).exec();
  if (!hunt || !sameOwner(hunt.created_by, userId)) {
    return denyHuntAccess(location);
  }

  return hunt;
};

const findByStringId = async <T>(
  id: string,
  load: (objectId: Types.ObjectId) => Promise<T | null>
) => {
  if (!id) return null;

  try {
    return await load(createBsonObjectId(id));
  } catch (err) {
    const invalidId =
      err instanceof Error &&
      (err.name === "BSONError" || err.name === "CastError");
    if (invalidId) return null;
    throw err;
  }
};

export const assertClueHuntAccess = async (
  clueId: string,
  userId: IdInput,
  location?: string
) => {
  const clue = await findByStringId(clueId, (id) =>
    ClueModel.findById(id).exec()
  );
  return assertHuntAccess(clue?.hunt_id, userId, location);
};

export const assertTeamHuntAccess = async (
  teamId: string,
  userId: IdInput,
  location?: string
) => {
  const team = await findByStringId(teamId, (id) =>
    TeamModel.findById(id).exec()
  );
  return assertHuntAccess(team?.hunt_id, userId, location);
};

export const assertResponseHuntAccess = async (
  responseId: string,
  userId: IdInput,
  location?: string
) => {
  const response = await findByStringId(responseId, (id) =>
    ResponseModel.findById(id).exec()
  );
  if (!response) {
    return assertHuntAccess(undefined, userId, location);
  }

  const team = await TeamModel.findById(response.team_id).exec();
  return assertHuntAccess(team?.hunt_id, userId, location);
};
