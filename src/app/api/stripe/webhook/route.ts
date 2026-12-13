import type Stripe from "stripe";

import { queueOrderConfirmation } from "@/lib/orders/emails";
import { markOrderExpired, markOrderPaid } from "@/lib/orders/mutations";
import { stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !secret) {
    return new Response("Missing signature", { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, secret);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const orderId = await markOrderPaid(event.data.object);

      if (orderId) queueOrderConfirmation(orderId);

      break;
    }
    case "checkout.session.expired":
      await markOrderExpired(event.data.object.id);
      break;
  }

  return Response.json({ received: true });
}
