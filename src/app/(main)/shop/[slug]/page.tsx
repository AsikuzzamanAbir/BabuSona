import { ProductDetail } from "@/components/shop/ProductDetail";
import { getProductBySlug } from "@/data/products";
import { notFound } from "next/navigation";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div style={{ background: "#ffffff", minHeight: "100vh" }}>
      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "48px clamp(1rem, 4vw, 4rem)",
        }}
      >
        <ProductDetail product={product} />
      </div>
    </div>
  );
}
