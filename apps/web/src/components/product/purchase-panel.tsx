"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckIcon, MinusIcon, PlusIcon, TruckIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/data";
import { addItem } from "@/lib/features/cart/cart-slice";
import { formatPrice } from "@/lib/format";
import { useAppDispatch } from "@/lib/hooks";
import { cn } from "@/lib/cn";

export function PurchasePanel({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const sizes = product.sizes ?? [{ label: "Standart", price: product.price }];
  const [sizeIndex, setSizeIndex] = useState(
    Math.max(0, sizes.findIndex((size) => size.price === product.price)),
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const size = sizes[sizeIndex] ?? sizes[0];
  const unitPrice = size.price;

  function addToCart() {
    dispatch(
      addItem({
        id: `${product.id}-${size.label}`,
        slug: product.slug,
        name: product.name.replace(/\s·.*$/, ""),
        meta: size.label,
        image: product.image,
        price: unitPrice,
        quantity,
      }),
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div>
      <div className="mt-3 flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-success/10 px-2 py-1 text-[11px] font-medium text-success">
          <span className="size-1.5 rounded-full bg-success" />
          {product.inStock ? "Stokda var" : "Stokda yoxdur"}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-pale px-2 py-1 text-[11px] font-medium text-brand">
          <TruckIcon className="size-3.5" />
          Çatdırılma 1-2 gün
        </span>
      </div>

      <p className="mt-4 text-[30px] font-extrabold leading-none tracking-[-0.02em] text-ink md:text-[34px]">
        {formatPrice(unitPrice)}
      </p>

      {sizes.length > 1 ? (
        <div className="mt-5">
          <p className="text-[12px] font-medium text-muted">Ölçü</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {sizes.map((option, index) => (
              <button
                key={option.label}
                type="button"
                onClick={() => setSizeIndex(index)}
                aria-pressed={index === sizeIndex}
                className={cn(
                  "h-9 rounded-[8px] border px-3.5 text-[13px] font-medium transition-colors",
                  index === sizeIndex
                    ? "border-brand bg-pale text-brand"
                    : "border-line bg-white text-ink hover:border-brand/50",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <div className="inline-flex h-11 w-32 shrink-0 items-center justify-between rounded-[10px] border border-line px-1.5 sm:w-32">
          <button
            type="button"
            aria-label="Azalt"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="grid size-8 place-items-center rounded-[6px] text-muted transition-colors hover:bg-pale hover:text-brand"
          >
            <MinusIcon className="size-4" />
          </button>
          <span className="text-sm font-semibold text-ink">{quantity}</span>
          <button
            type="button"
            aria-label="Artır"
            onClick={() => setQuantity((value) => Math.min(99, value + 1))}
            className="grid size-8 place-items-center rounded-[6px] text-muted transition-colors hover:bg-pale hover:text-brand"
          >
            <PlusIcon className="size-4" />
          </button>
        </div>

        <Button onClick={addToCart} size="lg" className="flex-1" disabled={!product.inStock}>
          {added ? (
            <>
              <CheckIcon className="size-4" />
              Səbətə əlavə olundu
            </>
          ) : (
            "Səbətə at"
          )}
        </Button>
      </div>

      <button
        type="button"
        disabled={!product.inStock}
        onClick={() => {
          addToCart();
          router.push("/cart");
        }}
        className="mt-3 w-full text-center text-[13px] font-semibold text-navy underline-offset-4 transition-colors hover:text-brand hover:underline disabled:cursor-not-allowed disabled:opacity-50"
      >
        İndi al
      </button>

      <p className="mt-4 text-[11px] leading-5 text-muted">
        50 ₼-dən yuxarı sifarişlərə çatdırılma pulsuzdur. Məhsul 14 gün ərzində qaytarıla bilər.
      </p>
    </div>
  );
}
