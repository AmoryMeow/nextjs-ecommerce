import type { OrderStatus } from "@/db/schema";
import { STATUS_LABELS } from "@/lib/orders/status";

import styles from "./OrderStatusBadge.module.css";

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}
