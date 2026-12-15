import styles from "./StoreFeatures.module.css";

const FEATURES = [
  {
    title: "Secure checkout",
    text: "Payments run through Stripe, so card details never touch our servers.",
    icon: <path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z" />,
  },
  {
    title: "Order updates by email",
    text: "A confirmation right after payment and a note when your order ships.",
    icon: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  },
  {
    title: "Tracked shipping",
    text: "Every shipment gets a tracking number you can follow until delivery.",
    icon: <path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" />,
  },
];

export function StoreFeatures() {
  return (
    <ul className={styles.list}>
      {FEATURES.map((feature) => (
        <li key={feature.title} className={styles.item}>
          <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
            {feature.icon}
          </svg>
          <h3 className={styles.title}>{feature.title}</h3>
          <p className={styles.text}>{feature.text}</p>
        </li>
      ))}
    </ul>
  );
}
