import twilio from "twilio";
import type { NextFunction, Request, Response } from "express";
import { AccountModel } from "@models/accounts";
import { HuntModel } from "@models/hunts";
import { twilioClient } from "@utils/twilioClient";
import { verifyTwilioWebhookSignature } from "@utils/twilioActions/verifyTwilioWebhookSignature";

const webhookUrl = "https://hooks.example.com/twilio/sms";
const subaccountSid = "ACaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
const subaccountToken = "subaccount-auth-token-for-tests";

vi.mock("@/config", () => ({
  default: {
    SERVER_TWILIO_WEBHOOK_URL: "https://hooks.example.com/twilio/sms",
  },
}));

vi.mock("@utils/twilioClient", () => ({
  twilioClient: {
    api: {
      accounts: vi.fn(),
    },
  },
}));

vi.mock("@models/hunts", () => ({
  HuntModel: {
    findOne: vi.fn(),
  },
}));

vi.mock("@models/accounts", () => ({
  AccountModel: {
    findOne: vi.fn(),
  },
}));

const params = {
  From: "+15551110000",
  To: "+15552220000",
  Body: "found it",
  NumMedia: "0",
};

function queryResult<T>(value: T) {
  return { exec: () => Promise.resolve(value) } as never;
}

function mockOwnedNumber() {
  vi.mocked(HuntModel.findOne).mockReturnValue(
    queryResult({ created_by: "user-1" })
  );
  vi.mocked(AccountModel.findOne).mockReturnValue(
    queryResult({ twilio_account_sid: subaccountSid })
  );
  vi.mocked(twilioClient.api.accounts).mockReturnValue({
    fetch: () => Promise.resolve({ authToken: subaccountToken }),
  } as never);
}

function createResponse() {
  const res = {
    headersSent: false,
    statusCode: 200,
    status: vi.fn(),
    send: vi.fn(),
  };
  res.status.mockImplementation((code: number) => {
    res.statusCode = code;
    return res;
  });
  res.send.mockImplementation(() => {
    res.headersSent = true;
    return res;
  });
  return res;
}

function createRequest(signature: string | undefined) {
  return {
    get: (name: string) =>
      name.toLowerCase() === "x-twilio-signature" ? signature : undefined,
    body: { ...params },
  } as unknown as Request;
}

describe("verifyTwilioWebhookSignature", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("allows a valid subaccount signature through to next", async () => {
    mockOwnedNumber();
    const signature = twilio.getExpectedTwilioSignature(
      subaccountToken,
      webhookUrl,
      params
    );
    const res = createResponse();
    const next = vi.fn() as unknown as NextFunction;

    await verifyTwilioWebhookSignature(
      createRequest(signature),
      res as unknown as Response,
      next
    );

    expect(twilioClient.api.accounts).toHaveBeenCalledWith(subaccountSid);
    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith();
    expect(res.status).not.toHaveBeenCalled();
  });

  test("rejects a missing signature with 403 and does not call next", async () => {
    mockOwnedNumber();
    const res = createResponse();
    const next = vi.fn() as unknown as NextFunction;

    await verifyTwilioWebhookSignature(
      createRequest(undefined),
      res as unknown as Response,
      next
    );

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.send).toHaveBeenCalledWith("Forbidden");
    expect(next).not.toHaveBeenCalled();
    expect(twilioClient.api.accounts).not.toHaveBeenCalled();
  });

  test("rejects a wrong signature with 403 and does not call next", async () => {
    mockOwnedNumber();
    const signature = twilio.getExpectedTwilioSignature(
      "different-auth-token",
      webhookUrl,
      params
    );
    const res = createResponse();
    const next = vi.fn() as unknown as NextFunction;

    await verifyTwilioWebhookSignature(
      createRequest(signature),
      res as unknown as Response,
      next
    );

    expect(twilioClient.api.accounts).toHaveBeenCalledWith(subaccountSid);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.send).toHaveBeenCalledWith("Forbidden");
    expect(next).not.toHaveBeenCalled();
  });

  test("rejects an unknown destination number with 403 and does not call next", async () => {
    vi.mocked(HuntModel.findOne).mockReturnValue(queryResult(null));
    const signature = twilio.getExpectedTwilioSignature(
      subaccountToken,
      webhookUrl,
      params
    );
    const res = createResponse();
    const next = vi.fn() as unknown as NextFunction;

    await verifyTwilioWebhookSignature(
      createRequest(signature),
      res as unknown as Response,
      next
    );

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.send).toHaveBeenCalledWith("Forbidden");
    expect(next).not.toHaveBeenCalled();
    expect(AccountModel.findOne).not.toHaveBeenCalled();
    expect(twilioClient.api.accounts).not.toHaveBeenCalled();
  });
});
