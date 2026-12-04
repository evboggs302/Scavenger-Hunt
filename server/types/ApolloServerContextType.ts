import type { Request, Response } from "express";
import type { UserPayload } from "@generated/graphql";
import type { AccountDocument } from "@models/accounts";

export interface ApolloServerContext {
  req: Request;
  res: Response;
  /** SHA-256 hash of the session cookie. Never the raw session id. */
  token: string;
  user: UserPayload;
  accounts: AccountDocument;
}
