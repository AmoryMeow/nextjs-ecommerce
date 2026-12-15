import "server-only";

import { and, eq } from "drizzle-orm";
import type Stripe from "stripe";

import { db } from "@/db";
import {
  orderItems,
  orders,
  type OrderStatus,
  type ShippingAddress,
} from "@/db/schema";
import { requireAdmin } from "@/lib/auth/session";
import { getNextStatus } from "@/lib/orders/status";

export type NewOrderItem = {
  productSlug: string;
  name: string;
  unitPriceCents: number;
  quantity: number;
};

/**
 * Saves the order as "pending" right after the Checkout Session is created,
 * with prices taken from our database. Returns the new order id.
 */
export async function createPendingOrder(
  stripeSessionId: string,
  items: NewOrderItem[],
): Promise<number> {
  const totalCents = items.reduce(
    (sum, item) => sum + item.unitPriceCents * item.quantity,
    0,
  );

  return db.transaction(async (tx) => {
    const [order] = await tx
      .insert(orders)
      .values({ stripeSessionId, totalCents })
      .returning({ id: orders.id });

    if (items.length > 0) {
      await tx
        .insert(orderItems)
        .values(items.map((item) => ({ ...item, orderId: order.id })));
    }
    return order.id;
  });
}

/**
 * Moves a pending order to "paid" and stores the customer details.
 *
 * The status check in WHERE makes it safe to call more than once and from
 * both the webhook and the return page: only the first call changes the row.
 * Returns the order id when this call marked it paid, otherwise null, so the
 * caller knows whether it is the one that should send the confirmation email.
 */
export async function markOrderPaid(
  session: Stripe.Checkout.Session,
): Promise<number | null> {
  if (session.payment_status !== "paid") return null;

  const shipping = session.collected_information?.shipping_details;
  const shippingAddress: ShippingAddress | null = shipping
    ? {
        name: shipping.name,
        line1: shipping.address.line1,
        line2: shipping.address.line2,
        city: shipping.address.city,
        state: shipping.address.state,
        postalCode: shipping.address.postal_code,
        country: shipping.address.country,
      }
    : null;

  const updated = await db
    .update(orders)
    .set({
      status: "paid",
      email: session.customer_details?.email ?? null,
      customerName: session.customer_details?.name ?? null,
      phone: session.customer_details?.phone ?? null,
      shippingAddress,
    })
    .where(
      and(eq(orders.stripeSessionId, session.id), eq(orders.status, "pending")),
    )
    .returning({ id: orders.id });

  return updated[0]?.id ?? null;
}

/**
 * Moves a pending order to "expired" when its Checkout Session expires
 * unpaid. A paid order is never touched. Returns false when nothing was updated.
 */
export async function markOrderExpired(
  stripeSessionId: string,
): Promise<boolean> {
  const updated = await db
    .update(orders)
    .set({ status: "expired" })
    .where(
      and(
        eq(orders.stripeSessionId, stripeSessionId),
        eq(orders.status, "pending"),
      ),
    )
    .returning({ id: orders.id });

  return updated.length > 0;
}

/**
 * Moves an order one step forward: paid → processing, shipped → delivered.
 * processing → shipped needs a tracking number, see markOrderShipped.
 *
 * `from` is the status the admin saw on the page. If the order has changed
 * since then, for example another admin already moved it, nothing happens.
 * Returns the new status, or null when nothing was updated.
 */
export async function advanceOrderStatus(
  orderId: number,
  from: OrderStatus,
): Promise<OrderStatus | null> {
  await requireAdmin();

  const to = getNextStatus(from);
  // Shipping needs a tracking number, so it goes through markOrderShipped.
  if (!to || to === "shipped") return null;

  const updated = await db
    .update(orders)
    .set({ status: to })
    .where(and(eq(orders.id, orderId), eq(orders.status, from)))
    .returning({ id: orders.id });

  return updated.length > 0 ? to : null;
}

/**
 * Moves a processing order to "shipped" and stores its tracking number.
 * Returns false when the order is not processing (anymore).
 */
export async function markOrderShipped(
  orderId: number,
  trackingNumber: string,
): Promise<boolean> {
  await requireAdmin();

  const updated = await db
    .update(orders)
    .set({ status: "shipped", trackingNumber })
    .where(and(eq(orders.id, orderId), eq(orders.status, "processing")))
    .returning({ id: orders.id });

  return updated.length > 0;
}
