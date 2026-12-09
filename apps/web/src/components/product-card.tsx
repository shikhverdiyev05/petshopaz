import Image from "next/image";
import Link from "next/link";
import { HeartIcon } from "@/components/icons";
import { Badge, Rating } from "@/components/ui/badge";
import type { Product } from "@/lib/data";
import { formatPrice } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full min-w-0 flex-col rounded-[12px] border border-line bg-white p-2.5 transition-[border-color,box-shadow] hover:border-brand/40 hover:shadow-[0_12px_30px_-18px_rgba(47,128,237,0.45)] md:p-3">
      <div className="relative overflow-hidden rounded-[10px] bg-pale">
        <Link href={`/product/${product.slug}`} className="block aspect-square p-3" tabIndex={-1}>
          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={400}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </Link>

        {product.isNew ? (
          <Badge className="absolute left-2 top-2">Yeni</Badge>
        ) : null}
        {!product.inStock ? (
          <Badge tone="muted" className="absolute left-2 top-2">
            Stokda yoxdur
          </Badge>
        ) : null}

        <button
          type="button"
          aria-label="Seçilmişlərə əlavə et"
          className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-white text-muted shadow-[0_2px_8px_rgba(16,24,40,0.08)] transition-colors hover:text-brand"
        >
          <HeartIcon className="size-4" />
        </button>
      </div>

      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-[11px] font-medium uppercase tracking-[0.04em] text-muted">{product.brand}</p>
        <h3 className="mt-1 line-clamp-2 text-[13px] font-medium leading-[1.35] text-ink md:text-sm">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-2.5 md:pt-3">
          <p className="whitespace-nowrap text-[14px] font-bold leading-5 text-ink sm:text-[15px] md:text-base">
            {formatPrice(product.price)}
          </p>
          <Rating value={product.rating} className="shrink-0" />
        </div>
      </div>
    </article>
  );
}
