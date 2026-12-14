"use server";

import { refresh } from "next/cache";

import type { OrderStatus } from "@/db/schema";
import { queueOrderShipped } from "@/lib/orders/emails";
import { advanceOrderStatus } from "@/lib/orders/mutations";
import { isOrderStatus } from "@/lib/orders/status";

export async function advanceOrder(
  orderId: number,
  from: OrderStatus,
): Promise<void> {
  if (!Number.isInteger(orderId) || !isOrderStatus(from)) return;

  const status = await advanceOrderStatus(orderId, from);

  if (status === "shipped") queueOrderShipped(orderId);

  refresh();
}
