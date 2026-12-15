import * as z from "zod";

/** Carrier tracking numbers: letters, digits, spaces and dashes, stored in upper case. */
export const trackingNumberSchema = z
  .string()
  .trim()
  .min(1, "Tracking number is required")
  .max(40, "Tracking number must be at most 40 characters")
  .regex(/^[A-Za-z0-9 -]+$/, "Use only letters, digits, spaces and dashes")
  .transform((value) => value.replace(/\s+/g, " ").toUpperCase());

export type ShipOrderState = {
  error?: string;
  /** What the admin typed, to refill the input after a failed submit. */
  value?: string;
};
