import Image from "next/image";
import Link from "next/link";

import { addToCart } from "@/lib/cart/actions";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products/types";

import styles from "./ProductDetails.module.css";

type ProductDetailsProps = {
  product: Product;
  /** Rendered inside the quick view modal instead of a full page. */
  inModal?: boolean;
};

export function ProductDetails({
  product,
  inModal = false,
}: ProductDetailsProps) {
  return (
    <article className={styles.wrapper}>
      {!inModal && (
        <Link href="/products" className={styles.back}>
          ← Back to catalog
        </Link>
      )}
      <div className={styles.layout}>
        <div className={styles.media}>
          <Image
            className={styles.image}
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 544px"
            // The main photo is visible right away, so load it with high priority.
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className={styles.info}>
          <p className={styles.category}>{product.category}</p>
          <h1 className={styles.name}>{product.name}</h1>
          <p className={styles.price}>{formatPrice(product.priceCents)}</p>
          <p className={product.inStock ? styles.inStock : styles.outOfStock}>
            {product.inStock ? "In stock" : "Out of stock"}
          </p>
          <form action={addToCart}>
            <input type="hidden" name="slug" value={product.slug} />
            <button
              type="submit"
              className={styles.addToCart}
              disabled={!product.inStock}
            >
              Add to cart
            </button>
          </form>
          <p className={styles.description}>{product.description}</p>
          {inModal && (
            // A plain <a> forces a full page load, which skips the interception and opens the full product page.
            <a
              href={`/products/${product.slug}`}
              className={styles.fullDetails}
            >
              View full details →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
