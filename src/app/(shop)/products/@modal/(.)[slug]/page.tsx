import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Modal } from "@/components/Modal/Modal";
import { ProductDetails } from "@/components/ProductDetails/ProductDetails";
import { ProductDetailsSkeleton } from "@/components/ProductDetails/ProductDetailsSkeleton";
import { getProductBySlug } from "@/lib/products/queries";

export default function ProductModal({
  params,
}: PageProps<"/products/[slug]">) {
  return (
    <Modal label="Product details">
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ModalContent params={params} />
      </Suspense>
    </Modal>
  );
}

async function ModalContent({
  params,
}: Pick<PageProps<"/products/[slug]">, "params">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  return <ProductDetails product={product} inModal />;
}
