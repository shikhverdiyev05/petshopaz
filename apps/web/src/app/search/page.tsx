import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";

export const metadata: Metadata = {
  title: "Axtarış",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const normalized = query.toLocaleLowerCase("az");

  const results = query
    ? products.filter(
        (product) =>
          product.name.toLocaleLowerCase("az").includes(normalized) ||
          product.brand.toLocaleLowerCase("az").includes(normalized),
      )
    : [];

  return (
    <div className="container-page py-8 md:py-10">
      <h1 className="text-[24px] font-bold tracking-[-0.01em] text-ink md:text-[30px]">Axtarış</h1>
      <p className="mt-1 text-[13px] text-muted md:text-sm">
        {query ? `"${query}" üçün ${results.length} nəticə` : "Axtarmaq üçün söz yazın."}
      </p>

      {results.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : query ? (
        <p className="mt-8 rounded-[12px] border border-line bg-pale/40 p-6 text-sm text-muted">
          Nəticə tapılmadı. Başqa söz ilə yoxlayın.
        </p>
      ) : null}
    </div>
  );
}
