import { MutationResolvers } from "@generated/graphql";
import { HuntModel } from "@models/hunts";
import { throwServerError } from "@utils/apolloErrorHandlers";
import { deprovisionNumber } from "@utils/twilioActions/deprovisionNumber";
import { createStripeChargePerHunt } from "@utils/stripeActions/charges/createStripeChargePerHunt";
import { assertHuntAccess } from "@utils/authz/assertHuntAccess";

export const markHuntComplete: MutationResolvers["markHuntComplete"] = async (
  _parent: unknown,
  { id },
  { accounts, user },
  { operation: { name } }
) => {
  const hunt = await assertHuntAccess(id, user._id, name?.value);

  try {
    const hunt_id = hunt._id;

    await deprovisionNumber(hunt.twilio_number);

    await HuntModel.updateOne(
      { _id: hunt_id },
      { is_active: false, marked_complete: true, twilio_number: "" }
    ).exec();

    const charge = await createStripeChargePerHunt(accounts, hunt);

    return charge.status === "succeeded";
  } catch {
    return throwServerError({
      location: name?.value,
      message: "Unable to deactivate this event.",
    });
  }
};
