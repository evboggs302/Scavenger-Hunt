import { GraphQLError } from "graphql";
import { Types } from "mongoose";
import { assertHuntAccess } from "@utils/authz/assertHuntAccess";

const exec = vi.hoisted(() => vi.fn());

vi.mock("@models/hunts", () => ({
  HuntModel: {
    findById: vi.fn(() => ({ exec })),
  },
}));

vi.mock("@utils/eventLogHelpers", () => ({
  createErrLog: vi.fn().mockResolvedValue(undefined),
}));

const denied = async (huntId: string, userId: string) => {
  try {
    await assertHuntAccess(huntId, userId, "assertHuntAccess.test");
    throw new Error("expected hunt access to be denied");
  } catch (err) {
    return err;
  }
};

describe("assertHuntAccess", () => {
  const ownerId = new Types.ObjectId();
  const huntId = new Types.ObjectId();

  beforeEach(() => {
    exec.mockReset();
  });

  test("authorized when created_by matches the session user", async () => {
    const hunt = { _id: huntId, created_by: ownerId };
    exec.mockResolvedValue(hunt);

    await expect(
      assertHuntAccess(huntId.toString(), ownerId.toString(), "getHunt")
    ).resolves.toBe(hunt);
  });

  test("missing hunt", async () => {
    exec.mockResolvedValue(null);

    const err = await denied(huntId.toString(), ownerId.toString());

    expect(err).toBeInstanceOf(GraphQLError);
    expect((err as GraphQLError).message).toBe("Unable to find hunt.");
    expect((err as GraphQLError).extensions.code).toBe(
      "OPERATION_RESOLUTION_FAILURE"
    );
  });

  test("not owned", async () => {
    exec.mockResolvedValue({
      _id: huntId,
      created_by: new Types.ObjectId(),
    });

    const err = await denied(huntId.toString(), ownerId.toString());

    expect(err).toBeInstanceOf(GraphQLError);
    expect((err as GraphQLError).message).toBe("Unable to find hunt.");
    expect((err as GraphQLError).extensions.code).toBe(
      "OPERATION_RESOLUTION_FAILURE"
    );
  });
});
