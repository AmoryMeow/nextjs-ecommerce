import Image from "next/image";
import Link from "next/link";

import { formatPrice } from "@/lib/format";
import { PRODUCT_CATEGORIES, type Product } from "@/lib/products/types";

import styles from "./HomeHero.module.css";

type HomeHeroProps = {
  /** Number of products in the catalog. */
  productCount: number;
  /** Number of products that can be ordered right now. */
  inStockCount: number;
  /** Up to three products shown as a collage next to the heading. */
  showcase: Product[];
};

export function HomeHero({
  productCount,
  inStockCount,
  showcase,
}: HomeHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Cartly store</p>
        <h1 className={styles.title}>Tech essentials for every day</h1>
        <p className={styles.description}>
          Headphones, watches, chargers and small things for your home, picked
          for quality and fair prices.
        </p>
        <div className={styles.actions}>
          <Link href="/products" className={styles.primary}>
            Shop the catalog
          </Link>
          <Link
            href={{ pathname: "/products", query: { inStock: "1" } }}
            className={styles.secondary}
          >
            In stock now
          </Link>
        </div>
        <dl className={styles.stats}>
          <div>
            <dt>Products</dt>
            <dd>{productCount}</dd>
          </div>
          <div>
            <dt>Categories</dt>
            <dd>{PRODUCT_CATEGORIES.length}</dd>
          </div>
          <div>
            <dt>Ready to ship</dt>
            <dd>{inStockCount}</dd>
          </div>
        </dl>
      </div>
      <ul className={styles.showcase}>
        {showcase.slice(0, 3).map((product) => (
          <li key={product.id} className={styles.item}>
            <Link href={`/products/${product.slug}`} className={styles.card}>
              <span className={styles.media}>
                <Image
                  className={styles.image}
                  src={product.image}
                  alt=""
                  fill
                  sizes="(max-width: 800px) 33vw, 280px"
                  // The collage is above the fold, so load it right away.
                  loading="eager"
                />
              </span>
              <span className={styles.label}>
                <span className={styles.name}>{product.name}</span>
                <span className={styles.price}>
                  {formatPrice(product.priceCents)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
