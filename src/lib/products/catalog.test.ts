import { describe, expect, it } from "vitest";

import {
  countByCategory,
  getRelatedProducts,
  pickFeatured,
} from "@/lib/products/catalog";
import type { Product, ProductCategory } from "@/lib/products/types";

function product(
  id: number,
  category: ProductCategory,
  inStock = true,
): Product {
  return {
    id,
    slug: `product-${id}`,
    name: `Product ${id}`,
    description: "",
    priceCents: 1000,
    image: "https://cdn.dummyjson.com/product-images/test.webp",
    category,
    inStock,
    createdAt: new Date("2026-01-01T00:00:00Z"),
  };
}

describe("countByCategory", () => {
  it("counts products in each category", () => {
    const products = [
      product(1, "audio"),
      product(2, "audio", false),
      product(3, "home"),
    ];

    expect(countByCategory(products)).toEqual({
      audio: 2,
      wearables: 0,
      accessories: 0,
      home: 1,
    });
  });

  it("returns zeros for an empty catalog", () => {
    expect(countByCategory([])).toEqual({
      audio: 0,
      wearables: 0,
      accessories: 0,
      home: 0,
    });
  });
});

describe("pickFeatured", () => {
  it("picks the first in-stock product of each category in category order", () => {
    const products = [
      product(1, "home"),
      product(2, "audio", false),
      product(3, "audio"),
      product(4, "audio"),
      product(5, "wearables"),
      product(6, "accessories"),
    ];

    expect(pickFeatured(products).map((item) => item.id)).toEqual([3, 5, 6, 1]);
  });

  it("skips categories without products in stock", () => {
    const products = [product(1, "audio"), product(2, "home", false)];

    expect(pickFeatured(products).map((item) => item.id)).toEqual([1]);
  });
});

describe("getRelatedProducts", () => {
  const catalog = [
    product(1, "audio"),
    product(2, "audio", false),
    product(3, "audio"),
    product(4, "wearables"),
    product(5, "wearables", false),
    product(6, "home"),
    product(7, "home"),
  ];

  it("puts the same category first, in-stock products before the rest", () => {
    expect(
      getRelatedProducts(catalog, "product-3").map((item) => item.id),
    ).toEqual([1, 2, 4, 6]);
  });

  it("fills up with in-stock products from other categories", () => {
    expect(
      getRelatedProducts(catalog, "product-6").map((item) => item.id),
    ).toEqual([7, 1, 3, 4]);
  });

  it("never includes the current product", () => {
    const related = getRelatedProducts(catalog, "product-1", 10);

    expect(related.map((item) => item.id)).not.toContain(1);
  });

  it("respects the limit", () => {
    expect(getRelatedProducts(catalog, "product-1", 2)).toHaveLength(2);
  });

  it("returns an empty list for an unknown product", () => {
    expect(getRelatedProducts(catalog, "missing")).toEqual([]);
  });
});
