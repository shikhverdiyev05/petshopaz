import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Gallery } from "@/components/product/gallery";
import { ProductTabs } from "@/components/product/product-tabs";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { ProductCard } from "@/components/product-card";
import { getCategory, getProduct, getRelatedProducts, products } from "@/lib/data";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product?.name ?? "Məhsul" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const related = [...getRelatedProducts(product), ...products.filter((item) => item.id !== product.id)]
    .filter((item, index, list) => list.findIndex((entry) => entry.id === item.id) === index)
    .slice(0, 4);

  return (
    <div className="container-page py-6 md:py-8">
      <Breadcrumbs
        items={[
          { label: "Ana səhifə", href: "/" },
          { label: "Kateqoriyalar", href: "/" },
          { label: category?.shortName ?? "Məhsullar", href: category ? `/category/${category.slug}` : "/" },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
        <Gallery images={product.images} name={product.name} />

        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand">
            {product.brand}
          </p>
          <h1 className="mt-1.5 text-[24px] font-extrabold leading-tight tracking-[-0.02em] text-ink md:text-[32px]">
            {product.name.replace(/\s·.*$/, "")}
          </h1>
          <p className="mt-2 max-w-[520px] text-[13px] leading-6 text-muted">{product.description}</p>

          <PurchasePanel product={product} />
          <ProductTabs product={product} />
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-[20px] font-bold tracking-[-0.01em] text-ink md:text-[24px]">Oxşar məhsullar</h2>
        <div className="mt-5 grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
