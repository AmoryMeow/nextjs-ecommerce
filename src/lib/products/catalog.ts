import {
  PRODUCT_CATEGORIES,
  type Product,
  type ProductCategory,
} from "@/lib/products/types";

/** Counts products in each category, including empty ones. */
export function countByCategory(
  products: Product[],
): Record<ProductCategory, number> {
  const counts = Object.fromEntries(
    PRODUCT_CATEGORIES.map((category) => [category, 0]),
  ) as Record<ProductCategory, number>;
  for (const product of products) {
    counts[product.category] += 1;
  }
  return counts;
}

/** Picks the first product in stock from each category, in category order. */
export function pickFeatured(products: Product[]): Product[] {
  return PRODUCT_CATEGORIES.map((category) =>
    products.find(
      (product) => product.category === category && product.inStock,
    ),
  ).filter((product): product is Product => product !== undefined);
}

/** Products to suggest next to the given one: its category first, then other products in stock. */
export function getRelatedProducts(
  products: Product[],
  slug: string,
  limit = 4,
): Product[] {
  const current = products.find((product) => product.slug === slug);
  if (!current) return [];

  const sameCategory = products.filter(
    (product) => product.category === current.category && product.slug !== slug,
  );

  const others = products.filter(
    (product) => product.category !== current.category && product.inStock,
  );

  return [
    ...sameCategory.filter((product) => product.inStock),
    ...sameCategory.filter((product) => !product.inStock),
    ...others,
  ].slice(0, limit);
}
