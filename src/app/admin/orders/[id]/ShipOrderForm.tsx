"use client";

import { useActionState } from "react";

import type { ShipOrderState } from "@/lib/orders/validation";

import styles from "../orders.module.css";

type ShipOrderFormProps = {
  action: (
    state: ShipOrderState,
    formData: FormData,
  ) => Promise<ShipOrderState>;
};

export function ShipOrderForm({ action }: ShipOrderFormProps) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form className={styles.shipForm} action={formAction}>
      <label className={styles.field}>
        <span className={styles.label}>Tracking number</span>
        <input
          className={styles.input}
          name="trackingNumber"
          defaultValue={state.value}
          required
          maxLength={40}
          autoComplete="off"
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "tracking-error" : undefined}
        />
        {state.error && (
          <span id="tracking-error" className={styles.error}>
            {state.error}
          </span>
        )}
      </label>
      <button type="submit" className={styles.advance} disabled={pending}>
        {pending ? "Saving…" : "Mark as Shipped"}
      </button>
    </form>
  );
}
