import z from "zod";
import { BaseModelSchema, Id, IdSchema, PaginatedResult } from "../common";

export type UserId = Id;

export enum UserStatus {
  /* user is active */
  ACTIVE = "ACTIVE",
  /* user account deactivated */
  INACTIVE = "INACTIVE",
}

export const EmailType = z.email();

export const PasswordType = z.string({}).min(8).max(64);

export const UserSchema = z.object({
  ...BaseModelSchema,
  email: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  trackEvents: z.boolean(),
  newsLetter: z.boolean(),
  password: z.string(),
  verified: z.boolean(),
  status: z.enum(UserStatus),
  imageUrl: z.optional(z.string()),
  title: z.optional(z.string()),
  externalId: z.optional(z.string()),
  platformId: z.union([IdSchema, z.null()]),
  teamId: z.optional(z.string()),
  upbrainAdmin: z.optional(z.string()),
  igniteToken: z.optional(z.string()),
  failedLoginAttempts: z.optional(z.number()),
  accountLockedUntil: z.optional(z.union([z.iso.datetime(), z.null()])),
  lastFailedLogin: z.optional(z.union([z.iso.datetime(), z.null()])),
});

export type User = z.infer<typeof UserSchema>;

export const UserMeta = z.object({
  id: z.string(),
  email: z.string(),
  firstName: z.string(),
  platformId: z.union([IdSchema, z.null()]),
  lastName: z.string(),
  imageUrl: z.optional(z.string()),
  title: z.optional(z.string()),
});

export type UserMeta = z.infer<typeof UserMeta>;

export const PaginatedUsers = PaginatedResult(UserSchema);
export type PaginatedUsers = z.infer<typeof PaginatedUsers>;
