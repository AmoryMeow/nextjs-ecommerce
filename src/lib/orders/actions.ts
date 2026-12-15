"use server";

import { refresh } from "next/cache";

import type { OrderStatus } from "@/db/schema";
import { queueOrderShipped } from "@/lib/orders/emails";
import { advanceOrderStatus, markOrderShipped } from "@/lib/orders/mutations";
import { isOrderStatus } from "@/lib/orders/status";
import {
  trackingNumberSchema,
  type ShipOrderState,
} from "@/lib/orders/validation";

export async function advanceOrder(
  orderId: number,
  from: OrderStatus,
): Promise<void> {
  if (!Number.isInteger(orderId) || !isOrderStatus(from)) return;

  await advanceOrderStatus(orderId, from);

  refresh();
}

export async function shipOrder(
  orderId: number,
  _prevState: ShipOrderState,
  formData: FormData,
): Promise<ShipOrderState> {
  const raw = String(formData.get("trackingNumber") ?? "");

  if (!Number.isInteger(orderId)) return { error: "Invalid order" };

  const result = trackingNumberSchema.safeParse(raw);
  if (!result.success)
    return { error: result.error.issues[0]?.message, value: raw };
  const shipped = await markOrderShipped(orderId, result.data);
  if (!shipped)
    return {
      error: "This order is no longer processing. Reload the page.",
      value: raw,
    };

  queueOrderShipped(orderId);
  refresh();

  return {};
}
