import Link from "next/link";

import type { ProductCategory } from "@/lib/products/types";

import styles from "./StockFilter.module.css";

type StockFilterProps = {
  /** Whether the catalog currently shows only products in stock. */
  inStockOnly: boolean;
  /** Current category; kept in the link so toggling the filter doesn't reset it. */
  activeCategory: ProductCategory | undefined;
  /** Current search query; kept in the link as well. */
  query?: string;
};

export function StockFilter({
  inStockOnly,
  activeCategory,
  query,
}: StockFilterProps) {
  return (
    <Link
      className={styles.link}
      href={{
        pathname: "/products",
        query: {
          category: activeCategory,
          q: query || undefined,
          inStock: inStockOnly ? undefined : "1",
        },
      }}
      aria-current={inStockOnly ? "true" : undefined}
    >
      <span className={styles.box} aria-hidden="true" />
      In stock only
    </Link>
  );
}
