import { describe, expect, it } from "vitest";

import { trackingNumberSchema } from "@/lib/orders/validation";

describe("trackingNumberSchema", () => {
  it.each([
    ["1Z999AA10123456784", "1Z999AA10123456784"],
    ["  lx123456789de  ", "LX123456789DE"],
    ["9400 1000   0000 0000", "9400 1000 0000 0000"],
    ["DHL-12345", "DHL-12345"],
  ])("accepts %j as %j", (input, expected) => {
    const result = trackingNumberSchema.safeParse(input);
    expect(result.success).toBe(true);
    expect(result.data).toBe(expected);
  });

  it.each([
    ["empty", "", "Tracking number is required"],
    ["only spaces", "   ", "Tracking number is required"],
    [
      "too long",
      "A".repeat(41),
      "Tracking number must be at most 40 characters",
    ],
    ["symbols", "ABC#123", "Use only letters, digits, spaces and dashes"],
  ])("rejects %s input", (_label, input, message) => {
    const result = trackingNumberSchema.safeParse(input);
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe(message);
  });
});
