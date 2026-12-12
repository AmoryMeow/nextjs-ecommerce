import { describe, expect, it } from "vitest";

import { getNextStatus, isOrderStatus } from "@/lib/orders/status";

describe("getNextStatus", () => {
  it.each([
    ["paid", "processing"],
    ["processing", "shipped"],
    ["shipped", "delivered"],
  ] as const)("moves %s to %s", (from, to) => {
    expect(getNextStatus(from)).toBe(to);
  });

  it.each(["pending", "expired", "delivered"] as const)(
    "has no admin step from %s",
    (status) => {
      expect(getNextStatus(status)).toBeNull();
    },
  );
});

describe("isOrderStatus", () => {
  it("accepts a known status", () => {
    expect(isOrderStatus("shipped")).toBe(true);
  });

  it.each([["unknown"], [""], [undefined], [["paid"]]])(
    "rejects %j",
    (value) => {
      expect(isOrderStatus(value)).toBe(false);
    },
  );
});
