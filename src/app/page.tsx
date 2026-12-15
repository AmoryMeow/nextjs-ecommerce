import Link from "next/link";

import { CategoryTiles } from "@/components/CategoryTiles/CategoryTiles";
import { HomeHero } from "@/components/HomeHero/HomeHero";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { StoreFeatures } from "@/components/StoreFeatures/StoreFeatures";
import { countByCategory, pickFeatured } from "@/lib/products/catalog";
import { getProducts } from "@/lib/products/queries";

import styles from "./page.module.css";

export default async function HomePage() {
  const products = await getProducts();
  const inStockCount = products.filter((product) => product.inStock).length;
  const featured = pickFeatured(products);
  const showcase = products
    .filter((product) => product.inStock)
    .sort((a, b) => b.priceCents - a.priceCents)
    .slice(0, 3);

  return (
    <div className={styles.page}>
      <HomeHero
        productCount={products.length}
        inStockCount={inStockCount}
        showcase={showcase}
      />
      <section aria-labelledby="categories-title">
        <div className={styles.sectionHeader}>
          <h2 id="categories-title" className={styles.sectionTitle}>
            Shop by category
          </h2>
        </div>
        <CategoryTiles counts={countByCategory(products)} />
      </section>
      <section aria-labelledby="featured-title">
        <div className={styles.sectionHeader}>
          <h2 id="featured-title" className={styles.sectionTitle}>
            Featured
          </h2>
          <Link href="/products" className={styles.viewAll}>
            View all →
          </Link>
        </div>
        <ul className={styles.grid}>
          {featured.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} headingLevel={3} />
            </li>
          ))}
        </ul>
      </section>
      <StoreFeatures />
    </div>
  );
}
