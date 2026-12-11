import type { ShippingAddress } from "@/db/schema";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatPrice(cents: number): string {
  return priceFormatter.format(cents / 100);
}

const dateTimeFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

/** Formats a timestamp like "Nov 9, 2026, 2:05 PM" (UTC, so server and client agree). */
export function formatDateTime(date: Date): string {
  return `${dateTimeFormatter.format(date)} UTC`;
}

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

function isPresent(value: string | null | undefined): value is string {
  return value !== null && value !== undefined && value !== "";
}

/**
 * Formats a shipping address as display lines, skipping empty parts:
 * ["Jane Doe", "1 Main St", "Apt 4", "Springfield, IL 62701", "United States"]
 */
export function formatAddress(address: ShippingAddress): string[] {
  const region = [address.state, address.postalCode]
    .filter(isPresent)
    .join(" ");
  const cityLine = [address.city, region].filter(isPresent).join(", ");
  const country = address.country
    ? (regionNames.of(address.country) ?? address.country)
    : null;

  return [address.name, address.line1, address.line2, cityLine, country].filter(
    isPresent,
  );
}
