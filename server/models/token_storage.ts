import { Schema, model } from "mongoose";

const { ObjectId } = Schema.Types;
const tokenStorageSchema = new Schema(
  {
    _id: {
      type: ObjectId,
      auto: true,
      required: true,
    },
    token: {
      type: String,
      required: true,
      // SHA-256 hex of the opaque session id. Never the raw session id.
    },
    issuedToUser: {
      type: String,
      ref: "User",
      required: true,
    },
    issuedAt: {
      type: Date,
      required: true,
    },
    expireAt: {
      type: Date,
      required: true,
    },
  },
  {
    versionKey: false,
  }
);

tokenStorageSchema.index({ expireAt: 1 }, { expireAfterSeconds: 0 });

export const TokenModel = model("Token", tokenStorageSchema, "token_storage"); // modelName, schemaName, collectionName
