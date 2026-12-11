import { describe, expect, it } from "vitest";

import type { ShippingAddress } from "@/db/schema";
import { formatAddress, formatDateTime, formatPrice } from "@/lib/format";

describe("formatPrice", () => {
  it.each([
    [12900, "$129.00"],
    [0, "$0.00"],
    [123456, "$1,234.56"],
  ])("formats %i cents as %s", (cents, expected) => {
    expect(formatPrice(cents)).toBe(expected);
  });
});

describe("formatDateTime", () => {
  it("formats a date in UTC with the time", () => {
    expect(formatDateTime(new Date("2026-11-08T21:05:00Z"))).toBe(
      "Nov 8, 2026, 9:05 PM UTC",
    );
  });
});

const fullAddress: ShippingAddress = {
  name: "Jane Doe",
  line1: "1 Main St",
  line2: "Apt 4",
  city: "Springfield",
  state: "IL",
  postalCode: "62701",
  country: "US",
};

describe("formatAdress", () => {
  it("formats a full address", () => {
    expect(formatAddress(fullAddress)).toEqual([
      "Jane Doe",
      "1 Main St",
      "Apt 4",
      "Springfield, IL 62701",
      "United States",
    ]);
  });

  it("skips empty lines", () => {
    expect(formatAddress({ ...fullAddress, line2: null, state: null })).toEqual(
      ["Jane Doe", "1 Main St", "Springfield, 62701", "United States"],
    );
  });

  it("keeps only the name when the rest is empty", () => {
    expect(
      formatAddress({
        ...fullAddress,
        line1: null,
        line2: null,
        city: null,
        state: null,
        postalCode: null,
        country: null,
      }),
    ).toEqual(["Jane Doe"]);
  });
});
