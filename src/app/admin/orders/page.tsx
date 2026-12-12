import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { OrderStatusBadge } from "@/components/OrderStatusBadge/OrderStatusBadge";
import { formatDateTime, formatPrice } from "@/lib/format";
import { getOrders } from "@/lib/orders/queries";
import {
  isOrderStatus,
  ORDER_STATUSES,
  STATUS_LABELS,
} from "@/lib/orders/status";

import styles from "./orders.module.css";

export const metadata: Metadata = {
  title: "Orders",
};

export default function OrdersPage({
  searchParams,
}: PageProps<"/admin/orders">) {
  return (
    <>
      <h1 className={styles.title}>Orders</h1>
      <Suspense fallback={<p className={styles.muted}>Loading orders…</p>}>
        <OrdersTable searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function OrdersTable({
  searchParams,
}: Pick<PageProps<"/admin/orders">, "searchParams">) {
  const { status } = await searchParams;
  const filter = isOrderStatus(status) ? status : undefined;

  const orders = await getOrders(filter);

  return (
    <>
      <nav className={styles.filters} aria-label="Filter orders by status">
        <Link
          href="/admin/orders"
          className={
            filter === undefined
              ? `${styles.filter} ${styles.filterActive}`
              : styles.filter
          }
          aria-current={filter === undefined ? "page" : undefined}
        >
          All
        </Link>
        {ORDER_STATUSES.map((value) => (
          <Link
            key={value}
            href={`/admin/orders?status=${value}`}
            className={
              filter === value
                ? `${styles.filter} ${styles.filterActive}`
                : styles.filter
            }
            aria-current={filter === value ? "page" : undefined}
          >
            {STATUS_LABELS[value]}
          </Link>
        ))}
      </nav>
      {orders.length === 0 ? (
        <p className={styles.muted}>No orders yet.</p>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order</th>
                <th>Date</th>
                <th>Status</th>
                <th>Email</th>
                <th className={styles.number}>Items</th>
                <th className={styles.number}>Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <Link href={`/admin/orders/${order.id}`}>#{order.id}</Link>
                  </td>
                  <td>{formatDateTime(order.createdAt)}</td>
                  <td>
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td>{order.email ?? "—"}</td>
                  <td className={styles.number}>
                    {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                  </td>
                  <td className={styles.number}>
                    {formatPrice(order.totalCents)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
