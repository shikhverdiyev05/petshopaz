import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { products, type Product } from "@/lib/data";

export const metadata: Metadata = {
  title: "Axtarış",
};

const filterLabels: Record<string, string> = {
  discount: "Endirimdə olanlar",
  new: "Yeni gələnlər",
  instock: "Stokda olanlar",
};

function applyFilter(list: Product[], filter: string): Product[] {
  switch (filter) {
    case "discount":
      return list.filter((product) => product.oldPrice);
    case "new":
      return list.filter((product) => product.isNew);
    case "instock":
      return list.filter((product) => product.inStock);
    default:
      return list;
  }
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; f?: string }>;
}) {
  const { q, f } = await searchParams;
  const query = (q ?? "").trim();
  const filter = (f ?? "").trim();
  const normalized = query.toLocaleLowerCase("az");

  const base = applyFilter(products, filter);
  const results = query
    ? base.filter(
        (product) =>
          product.name.toLocaleLowerCase("az").includes(normalized) ||
          product.brand.toLocaleLowerCase("az").includes(normalized),
      )
    : filter
      ? base
      : [];

  let summary = "Axtarmaq üçün söz yazın.";
  if (query) summary = `"${query}" üçün ${results.length} nəticə`;
  else if (filter) summary = `${filterLabels[filter] ?? "Nəticələr"} · ${results.length} məhsul`;

  return (
    <div className="container-page py-8 md:py-10">
      <h1 className="text-[24px] font-bold tracking-[-0.01em] text-ink md:text-[30px]">
        {filter && !query ? (filterLabels[filter] ?? "Axtarış") : "Axtarış"}
      </h1>
      <p className="mt-1 text-[13px] text-muted md:text-sm">{summary}</p>

      {results.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-2.5 md:gap-5 lg:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : query || filter ? (
        <p className="mt-8 rounded-[12px] border border-line bg-pale/40 p-6 text-sm text-muted">
          Nəticə tapılmadı. Başqa söz və ya filtr ilə yoxlayın.
        </p>
      ) : null}
    </div>
  );
}
