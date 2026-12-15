import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Row,
  Section,
  Text,
} from "react-email";

import type { Order, OrderItem } from "@/db/schema";
import { formatAddress, formatPrice } from "@/lib/format";

import * as styles from "./styles";

type OrderConfirmationProps = {
  order: Order & { items: OrderItem[] };
};

export default function OrderConfirmation({ order }: OrderConfirmationProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{`Your Cartly order #${order.id} is confirmed`}</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Text style={styles.logo}>Cartly</Text>
          <Heading style={styles.heading}>Thanks for your order!</Heading>
          <Text style={styles.text}>
            Hi {order.customerName ?? "there"}, we’ve received your payment for
            order #{order.id}. We’ll email you again when it ships.
          </Text>
          <Section>
            <Text style={styles.sectionTitle}>Order summary</Text>
            {order.items.map((item) => (
              <Row key={item.id}>
                <Column>
                  <Text style={styles.itemName}>
                    {item.name} × {item.quantity}
                  </Text>
                </Column>
                <Column>
                  <Text style={styles.itemPrice}>
                    {formatPrice(item.unitPriceCents * item.quantity)}
                  </Text>
                </Column>
              </Row>
            ))}
            <Hr style={styles.hr} />
            <Row>
              <Column>
                <Text style={styles.total}>Total</Text>
              </Column>
              <Column>
                <Text style={styles.totalPrice}>
                  {formatPrice(order.totalCents)}
                </Text>
              </Column>
            </Row>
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
            Cartly is a learning project. Payments run in Stripe test mode, so
            no real money was charged.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

OrderConfirmation.PreviewProps = {
  order: {
    id: 42,
    stripeSessionId: "cs_test_preview",
    status: "paid",
    email: "jane@example.com",
    customerName: "Jane Doe",
    phone: "+1 555 0100",
    trackingNumber: null,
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
} satisfies OrderConfirmationProps;
