import { cacheLife, cacheTag } from "next/cache";

import { ProductCard } from "@/components/ProductCard/ProductCard";
import { getRelatedProducts } from "@/lib/products/catalog";
import { getProducts } from "@/lib/products/queries";

import styles from "./RelatedProducts.module.css";

type RelatedProductsProps = {
  /** Slug of the product shown on the page. */
  slug: string;
};

export async function RelatedProducts({ slug }: RelatedProductsProps) {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const related = getRelatedProducts(await getProducts(), slug);

  if (related.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="related-title">
      <h2 id="related-title" className={styles.title}>
        You may also like
      </h2>
      <ul className={styles.list}>
        {related.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} headingLevel={3} />
          </li>
        ))}
      </ul>
    </section>
  );
}
