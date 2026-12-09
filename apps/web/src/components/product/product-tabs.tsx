"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { StarIcon } from "@/components/icons";
import type { Product } from "@/lib/data";

const tabTrigger =
  "border-b-2 border-transparent px-0.5 pb-3 text-[13px] font-medium text-muted transition-colors data-[state=active]:border-brand data-[state=active]:text-brand";

export function ProductTabs({ product }: { product: Product }) {
  return (
    <Tabs.Root defaultValue="composition" className="mt-8 border-t border-line pt-6">
      <Tabs.List className="flex flex-wrap gap-6 border-b border-line">
        <Tabs.Trigger value="composition" className={tabTrigger}>
          Tərkib
        </Tabs.Trigger>
        <Tabs.Trigger value="usage" className={tabTrigger}>
          Tətbiq qaydası
        </Tabs.Trigger>
        <Tabs.Trigger value="reviews" className={tabTrigger}>
          Rəylər ({product.reviewCount})
        </Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="composition" className="pt-4 text-[13px] leading-6 text-muted outline-none">
        {product.composition}
      </Tabs.Content>

      <Tabs.Content value="usage" className="pt-4 text-[13px] leading-6 text-muted outline-none">
        {product.usage}
      </Tabs.Content>

      <Tabs.Content value="reviews" className="pt-4 outline-none">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-0.5 text-gold">
              {[0, 1, 2, 3, 4].map((index) => (
                <StarIcon key={index} className={index < Math.round(product.rating) ? "size-4" : "size-4 text-line"} />
              ))}
            </div>
            <p className="text-[13px] font-semibold text-ink">
              {product.rating.toFixed(1).replace(".", ",")} / 5 · {product.reviewCount} rəy
            </p>
          </div>
          <p className="text-[13px] leading-6 text-muted">
            Müştərilərimiz bu məhsulu yüksək qiymətləndirir. Rəy yazmaq üçün hesabınıza daxil olun.
          </p>
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}
