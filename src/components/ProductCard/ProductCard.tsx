import Image from "next/image";
import Link from "next/link";

import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products/types";

import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
  eager?: boolean;
  /** Heading level of the product name; use 3 when the card sits under a section h2. */
  headingLevel?: 2 | 3;
};

export function ProductCard({
  product,
  eager = false,
  headingLevel = 2,
}: ProductCardProps) {
  const Heading = headingLevel === 3 ? "h3" : "h2";

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image
          className={styles.image}
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 544px) 100vw, (max-width: 800px) 50vw, (max-width: 1056px) 33vw, 264px"
          // Images in the first row are visible right away, so do not lazy-load them.
          loading={eager ? "eager" : "lazy"}
        />
      </div>
      <div className={styles.body}>
        <p className={styles.category}>{product.category}</p>
        <Heading className={styles.name}>
          <Link href={`/products/${product.slug}`} className={styles.link}>
            {product.name}
          </Link>
        </Heading>
        <p className={styles.description}>{product.description}</p>
        <div className={styles.footer}>
          <span className={styles.price}>
            {formatPrice(product.priceCents)}
          </span>
          {!product.inStock && (
            <span className={styles.outOfStock}>Out of stock</span>
          )}
        </div>
      </div>
    </article>
  );
}
