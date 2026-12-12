import "server-only";

import { db } from "@/db";
import type { OrderStatus } from "@/db/schema";
import { requireAdmin } from "@/lib/auth/session";

export async function getOrders(status?: OrderStatus) {
  await requireAdmin();

  return db.query.orders.findMany({
    orderBy: (orders, { desc }) => [desc(orders.createdAt)],
    with: { items: true },
    where: status ? (orders, { eq }) => eq(orders.status, status) : undefined,
  });
}

export async function getOrderById(id: number) {
  await requireAdmin();

  return db.query.orders.findFirst({
    where: (orders, { eq }) => eq(orders.id, id),
    with: { items: true },
  });
}
