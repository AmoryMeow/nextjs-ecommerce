import "server-only";

import type { ReactElement } from "react";
import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.EMAIL_FROM;

// Unlike Stripe, email is optional: without a key (CI, a fresh clone) the app
// still works and emails are skipped with a warning instead of failing.
const resend = apiKey ? new Resend(apiKey) : null;

type SendEmailOptions = {
  to: string;
  subject: string;
  /** The email body as a React Email component, e.g. <OrderConfirmation order={order} />. */
  react: ReactElement;
  /**
   * Resend sends one email per key and ignores repeats for 24 hours,
   * a second guard against duplicates on top of our status checks.
   */
  idempotencyKey: string;
};

export async function sendEmail({
  to,
  subject,
  react,
  idempotencyKey,
}: SendEmailOptions): Promise<void> {
  if (!resend || !from) {
    console.warn(`Email is not configured, skipping "${subject}" to ${to}`);
    return;
  }

  const { error } = await resend.emails.send(
    { from, to, subject, react },
    { idempotencyKey },
  );

  if (error) {
    throw new Error(`Failed to send "${subject}": ${error.message}`);
  }
}
