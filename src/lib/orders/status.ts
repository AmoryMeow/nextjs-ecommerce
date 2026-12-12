import { orderStatusEnum, type OrderStatus } from "@/db/schema";

export const ORDER_STATUSES = orderStatusEnum.enumValues;

export const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  paid: "Paid",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  expired: "Expired",
};

/**
 * Steps an admin may take. Payment statuses (pending → paid / expired)
 * are set only by Stripe, so they are not listed here.
 */
const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  paid: "processing",
  processing: "shipped",
  shipped: "delivered",
};

/** The status an admin can move the order to, or null when there is none. */
export function getNextStatus(status: OrderStatus): OrderStatus | null {
  return NEXT_STATUS[status] ?? null;
}

/** Narrows untrusted input (search params, form data) to an OrderStatus. */
export function isOrderStatus(value: unknown): value is OrderStatus {
  return (
    typeof value === "string" &&
    (ORDER_STATUSES as readonly string[]).includes(value)
  );
}
