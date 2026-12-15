import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "react-email";

import type { Order, OrderItem } from "@/db/schema";
import { formatAddress } from "@/lib/format";

import * as styles from "./styles";

type OrderShippedProps = {
  order: Order & { items: OrderItem[] };
};

export default function OrderShipped({ order }: OrderShippedProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{`Your Cartly order #${order.id} is on its way`}</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Text style={styles.logo}>Cartly</Text>
          <Heading style={styles.heading}>Your order is on its way!</Heading>
          <Text style={styles.text}>
            Hi {order.customerName ?? "there"}, good news: order #{order.id} has
            shipped.
          </Text>
          {order.trackingNumber && (
            <Section>
              <Text style={styles.sectionTitle}>Tracking number</Text>
              <Text style={styles.tracking}>{order.trackingNumber}</Text>
            </Section>
          )}
          <Section>
            <Text style={styles.sectionTitle}>In this package</Text>
            {order.items.map((item) => (
              <Text key={item.id} style={styles.itemName}>
                {item.name} × {item.quantity}
              </Text>
            ))}
          </Section>
          {order.shippingAddress && (
            <Section>
              <Text style={styles.sectionTitle}>Shipping to</Text>
              <Text style={styles.address}>
                {formatAddress(order.shippingAddress).map((line, index) => (
                  <span key={index}>
                    {line}
                    <br />
                  </span>
                ))}
              </Text>
            </Section>
          )}
          <Text style={styles.footer}>
            Cartly is a learning project. Nothing is actually shipped, but
            thanks for trying it out.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

OrderShipped.PreviewProps = {
  order: {
    id: 42,
    stripeSessionId: "cs_test_preview",
    status: "shipped",
    email: "jane@example.com",
    customerName: "Jane Doe",
    phone: "+1 555 0100",
    trackingNumber: "1Z999AA10123456784",
    shippingAddress: {
      name: "Jane Doe",
      line1: "1 Main St",
      line2: "Apt 4",
      city: "Springfield",
      state: "IL",
      postalCode: "62701",
      country: "US",
    },
    createdAt: new Date("2026-12-12T10:00:00Z"),
    totalCents: 38700,
    items: [
      {
        id: 1,
        orderId: 42,
        productSlug: "pulse-earbuds",
        name: "Pulse Earbuds",
        unitPriceCents: 12900,
        quantity: 2,
      },
      {
        id: 2,
        orderId: 42,
        productSlug: "nomad-silicone-case",
        name: "Nomad Silicone Case",
        unitPriceCents: 12900,
        quantity: 1,
      },
    ],
  },
} satisfies OrderShippedProps;
