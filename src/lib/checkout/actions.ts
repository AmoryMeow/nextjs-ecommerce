"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type Stripe from "stripe";

import { CART_COOKIE, parseCart } from "@/lib/cart/cookie";
import { createPendingOrder, type NewOrderItem } from "@/lib/orders/mutations";
import { getProducts } from "@/lib/products/queries";
import { getSiteUrl } from "@/lib/site";
import { stripe } from "@/lib/stripe";

export async function checkout(): Promise<void> {
  const items = parseCart((await cookies()).get(CART_COOKIE)?.value);
  const products = await getProducts();
  const bySlug = new Map(products.map((product) => [product.slug, product]));

  const available = items.flatMap((item) => {
    const product = bySlug.get(item.slug);
    return product?.inStock ? [{ product, quantity: item.quantity }] : [];
  });

  if (available.length === 0) {
    redirect("/cart");
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] =
    available.map(({ product, quantity }) => ({
      quantity,
      price_data: {
        currency: "usd",
        unit_amount: product.priceCents,
        product_data: {
          name: product.name,
          images: [product.image],
          metadata: { slug: product.slug },
        },
      },
    }));

  const pendingItems: NewOrderItem[] = available.map(
    ({ product, quantity }) => ({
      productSlug: product.slug,
      name: product.name,
      unitPriceCents: product.priceCents,
      quantity,
    }),
  );

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    success_url: `${getSiteUrl()}/checkout/complete?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${getSiteUrl()}/cart`,
    shipping_address_collection: {
      allowed_countries: ["US", "CA", "GB", "DE", "FR", "NL"],
    },
    phone_number_collection: {
      enabled: true,
    },
    expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
  });

  if (!session.url) {
    throw new Error("Stripe did not return a checkout URL");
  }

  await createPendingOrder(session.id, pendingItems);

  redirect(session.url);
}
