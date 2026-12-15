import Link from "next/link";

import { PRODUCT_CATEGORIES, type ProductCategory } from "@/lib/products/types";

import styles from "./CategoryTiles.module.css";

const DESCRIPTIONS: Record<ProductCategory, string> = {
  audio: "Headphones, earbuds and speakers",
  wearables: "Smartwatches and classic timepieces",
  accessories: "Chargers, power banks and cases",
  home: "Lamps and gadgets for your desk",
};

type CategoryTilesProps = {
  /** How many products each category has. */
  counts: Record<ProductCategory, number>;
};

export function CategoryTiles({ counts }: CategoryTilesProps) {
  return (
    <ul className={styles.grid}>
      {PRODUCT_CATEGORIES.map((category) => (
        <li key={category}>
          <Link
            href={{ pathname: "/products", query: { category } }}
            className={styles.tile}
          >
            <span className={styles.name}>{category}</span>
            <span className={styles.description}>{DESCRIPTIONS[category]}</span>
            <span className={styles.footer}>
              {counts[category]}{" "}
              {counts[category] === 1 ? "product" : "products"}
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
