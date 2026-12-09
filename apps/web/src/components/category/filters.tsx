"use client";

import * as Slider from "@radix-ui/react-slider";
import { useState, type ReactNode } from "react";
import { PlusIcon } from "@/components/icons";
import { formatPrice } from "@/lib/format";

interface FilterGroup {
  id: string;
  title: string;
  options: string[];
  counts: number[];
}

const groups: FilterGroup[] = [
  { id: "brand", title: "Brend", options: ["Royal Canin", "Prestige", "Trixie", "CatSan"], counts: [4, 4, 4, 4] },
  {
    id: "delivery",
    title: "Çatdırılma günü",
    options: ["1 gün", "1-2 gün", "2-3 gün", "3-5 gün"],
    counts: [8, 4, 2, 2],
  },
  { id: "unit", title: "Ölçmə vahidi", options: ["400 q", "2 kq", "4 kq"], counts: [3, 3, 2] },
  { id: "type", title: "Yem növü", options: ["Quru yem", "Yaş yem", "Mükafat", "Vitamin"], counts: [6, 5, 3, 2] },
];

function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group border-t border-line py-3.5 first:border-t-0 first:pt-0" open>
      <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
        {title}
        <PlusIcon className="size-4 text-muted transition-transform group-open:rotate-45" />
      </summary>
      <div className="mt-3 space-y-2.5">{children}</div>
    </details>
  );
}

function CheckRow({ id, label, count }: { id: string; label: string; count: number }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center gap-2.5 text-[13px] text-ink">
      <input
        id={id}
        type="checkbox"
        className="size-4 shrink-0 cursor-pointer appearance-none rounded-[4px] border border-line bg-white transition-colors checked:border-brand checked:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      />
      <span className="flex-1">{label}</span>
      <span className="text-[11px] text-muted">{count}</span>
    </label>
  );
}

export function FilterPanel({ idPrefix }: { idPrefix: string }) {
  const [range, setRange] = useState([0, 60]);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-ink">Filter</h2>
        <button type="button" className="text-[12px] font-medium text-brand hover:underline">
          Hamısını təmizlə
        </button>
      </div>

      <div className="mt-4">
        {groups.map((group) => (
          <FilterSection key={group.id} title={group.title}>
            {group.options.map((option, index) => (
              <CheckRow
                key={option}
                id={`${idPrefix}-${group.id}-${index}`}
                label={option}
                count={group.counts[index]}
              />
            ))}
          </FilterSection>
        ))}

        <FilterSection title="Qiymət">
          <div className="pt-1">
            <Slider.Root
              value={range}
              onValueChange={setRange}
              min={0}
              max={60}
              step={1}
              minStepsBetweenThumbs={1}
              className="relative flex h-5 w-full touch-none select-none items-center"
              aria-label="Qiymət aralığı"
            >
              <Slider.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-line">
                <Slider.Range className="absolute h-full bg-brand" />
              </Slider.Track>
              <Slider.Thumb className="block size-4 rounded-full border-2 border-brand bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" />
              <Slider.Thumb className="block size-4 rounded-full border-2 border-brand bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" />
            </Slider.Root>
            <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
              <span>{formatPrice(range[0])}</span>
              <span>{formatPrice(range[1])}</span>
            </div>
          </div>
        </FilterSection>

        <FilterSection title="Rəylər">
          {["5 ulduz", "4 ulduz və yuxarı", "3 ulduz və yuxarı"].map((option, index) => (
            <CheckRow key={option} id={`${idPrefix}-rating-${index}`} label={option} count={index + 2} />
          ))}
        </FilterSection>
      </div>
    </div>
  );
}
