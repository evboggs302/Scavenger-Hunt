import type { RequestHandler, Response } from "express";
import twilio from "twilio";
import config from "@/config";
import { AccountModel } from "@models/accounts";
import { HuntModel } from "@models/hunts";
import { twilioClient } from "@utils/twilioClient";

const { SERVER_TWILIO_WEBHOOK_URL } = config;

/**
 * Twilio signs a webhook with the auth token of the account that owns the
 * number. Hunt numbers are purchased on the user's subaccount, so the parent
 * TWILIO_AUTH_TOKEN will not validate these requests. The subaccount token is
 * read only to check the signature and is never logged, stored, or returned.
 *
 * The signed URL is the smsUrl configured on the number
 * (SERVER_TWILIO_WEBHOOK_URL), which may differ from req.originalUrl.
 */
export const verifyTwilioWebhookSignature: RequestHandler = async (
  req,
  res,
  next
) => {
  try {
    const signature = req.get("X-Twilio-Signature");
    const params = req.body;
    const to = params?.To;

    if (!signature || typeof to !== "string" || to.length === 0) {
      reject(res);
      return;
    }

    const hunt = await HuntModel.findOne({ twilio_number: to }).exec();
    const account = hunt
      ? await AccountModel.findOne({ user: hunt.created_by }).exec()
      : null;
    const subaccountSid = account?.twilio_account_sid;

    if (!subaccountSid) {
      reject(res);
      return;
    }

    const subaccount = await twilioClient.api.accounts(subaccountSid).fetch();
    if (!subaccount.authToken) {
      reject(res);
      return;
    }

    const valid = twilio.validateRequest(
      subaccount.authToken,
      signature,
      SERVER_TWILIO_WEBHOOK_URL,
      params
    );

    if (!valid) {
      reject(res);
      return;
    }
  } catch {
    if (!res.headersSent) {
      reject(res);
    }
    return;
  }

  next();
};

function reject(res: Response) {
  res.status(403).send("Forbidden");
}
