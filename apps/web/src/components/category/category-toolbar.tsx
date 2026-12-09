"use client";

import * as Dialog from "@radix-ui/react-dialog";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useState } from "react";
import { CheckIcon, ChevronDownIcon, CloseIcon, FilterIcon, GridIcon, ListIcon } from "@/components/icons";
import { FilterPanel } from "@/components/category/filters";
import { sortOptions } from "@/lib/data";
import { cn } from "@/lib/cn";

export function MobileFilterButton() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="inline-flex items-center gap-2 rounded-[8px] border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink lg:hidden">
        <FilterIcon className="size-4" />
        Filter
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-deep/40" />
        <Dialog.Content className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-[16px] bg-white p-5 lg:hidden">
          <div className="mb-4 flex items-center justify-between">
            <Dialog.Title className="text-[15px] font-semibold text-ink">Filterlər</Dialog.Title>
            <Dialog.Close aria-label="Bağla" className="grid size-8 place-items-center rounded-full text-muted hover:bg-pale">
              <CloseIcon className="size-4" />
            </Dialog.Close>
          </div>
          <FilterPanel idPrefix="mobile" />
          <Dialog.Close className="mt-5 h-11 w-full rounded-[10px] bg-gold text-sm font-semibold text-ink">
            Nəticəni göstər
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function SortMenu() {
  const [value, setValue] = useState("popular");
  const current = sortOptions.find((option) => option.value === value) ?? sortOptions[0];

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="inline-flex items-center gap-2 rounded-[8px] border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink data-[state=open]:border-brand data-[state=open]:text-brand">
        {current.label}
        <ChevronDownIcon className="size-4" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={6}
          className="z-50 w-52 rounded-[12px] border border-line bg-white p-1.5 shadow-[0_18px_40px_-20px_rgba(17,37,74,0.45)]"
        >
          {sortOptions.map((option) => (
            <DropdownMenu.Item
              key={option.value}
              onSelect={() => setValue(option.value)}
              className="flex items-center justify-between rounded-[8px] px-2.5 py-2 text-[13px] text-ink outline-none data-[highlighted]:bg-pale data-[highlighted]:text-brand"
            >
              {option.label}
              {value === option.value ? <CheckIcon className="size-4 text-brand" /> : null}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

export function ViewToggle() {
  return (
    <div className="hidden items-center gap-1 rounded-[8px] border border-line bg-white p-1 md:flex">
      <span className="grid size-7 place-items-center rounded-[6px] bg-pale text-brand">
        <GridIcon className="size-4" />
      </span>
      <span className="grid size-7 place-items-center rounded-[6px] text-muted">
        <ListIcon className="size-4" />
      </span>
    </div>
  );
}

export function Pagination({ pages, current = 1 }: { pages: number; current?: number }) {
  if (pages <= 1) return null;

  return (
    <nav aria-label="Səhifələr" className="mt-9 flex items-center justify-center gap-1.5">
      {Array.from({ length: pages }, (_, index) => index + 1).map((page) => (
        <a
          key={page}
          href={`?page=${page}`}
          aria-current={page === current ? "page" : undefined}
          className={cn(
            "grid size-8 place-items-center rounded-[8px] text-[13px] font-medium transition-colors",
            page === current ? "bg-pale text-brand" : "text-muted hover:bg-pale hover:text-brand",
          )}
        >
          {page}
        </a>
      ))}
    </nav>
  );
}
