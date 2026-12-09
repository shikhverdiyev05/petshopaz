import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FilterPanel } from "@/components/category/filters";
import { MobileFilterButton, Pagination, SortMenu, ViewToggle } from "@/components/category/category-toolbar";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductCard } from "@/components/product-card";
import { categories, getCategory, getProductsByCategory, products } from "@/lib/data";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  return { title: category?.name ?? "Kateqoriya" };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);

  if (!category) notFound();

  const own = getProductsByCategory(slug);
  const rest = products.filter((product) => product.categorySlug !== slug);
  const list = [...own, ...rest].slice(0, 9);
  const pages = Math.max(1, Math.ceil(category.productCount / 9));

  return (
    <div className="container-page py-6 md:py-8">
      <Breadcrumbs
        items={[
          { label: "Ana səhifə", href: "/" },
          { label: "Kateqoriyalar", href: "/" },
          { label: category.shortName },
        ]}
      />

      <div className="mt-4">
        <h1 className="text-[26px] font-extrabold tracking-[-0.02em] text-navy md:text-[34px]">
          {category.name}
        </h1>
        <p className="mt-1.5 text-[13px] text-muted">{category.productCount} məhsul</p>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-4 lg:gap-8">
        <aside className="hidden lg:col-span-1 lg:block">
          <div className="sticky top-6 rounded-[12px] border border-line bg-white p-4">
            <FilterPanel idPrefix="desktop" />
          </div>
        </aside>

        <div className="min-w-0 lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <MobileFilterButton />
            <div className="ml-auto flex items-center gap-2">
              <ViewToggle />
              <SortMenu />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4">
            {list.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination pages={pages} />
        </div>
      </div>
    </div>
  );
}
