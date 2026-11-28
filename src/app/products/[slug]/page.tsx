import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchProductBySlugFromSupabase } from "@/lib/products";
import ProductDetailClient from "@/components/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProductBySlugFromSupabase(slug);
  if (!product) {
    return { title: "Piece Not Found | LUJAIN DUBAI" };
  }
  return {
    title: `${product.title} | LUJAIN DUBAI`,
    description: product.subtitle,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await fetchProductBySlugFromSupabase(slug);
  if (!product) {
    notFound();
  }
  return <ProductDetailClient product={product} />;
}
