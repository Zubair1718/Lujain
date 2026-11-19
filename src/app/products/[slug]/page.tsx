import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS } from "@/data/catalog";
import ProductDetailClient from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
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
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    notFound();
  }
  return <ProductDetailClient product={product} />;
}
