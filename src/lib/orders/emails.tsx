import "server-only";

import { after } from "next/server";

import { db } from "@/db";
import OrderConfirmation from "@/emails/OrderConfirmation";
import { sendEmail } from "@/lib/email";

/**
 * Emails the customer that their order is paid. Call it only after
 * markOrderPaid returned an id, so each order gets one confirmation.
 * Throws when sending fails; the caller decides how to log it.
 */
export async function sendOrderConfirmation(orderId: number): Promise<void> {
  const order = await db.query.orders.findFirst({
    where: (orders, { eq }) => eq(orders.id, orderId),
    with: { items: true },
  });

  if (!order?.email) return;

  await sendEmail({
    to: order.email,
    subject: `Your Cartly order #${order.id} is confirmed`,
    react: <OrderConfirmation order={order} />,
    idempotencyKey: `order-confirmation/${order.id}`,
  });
}

/** Sends the confirmation after the response, so the webhook answers Stripe right away. */
export function queueOrderConfirmation(orderId: number): void {
  after(async () => {
    try {
      await sendOrderConfirmation(orderId);
    } catch (error) {
      console.error("Failed to send order confirmation", orderId, error);
    }
  });
}
