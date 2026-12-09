"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBagShopping,
  faChevronDown,
  faHeart,
  faMagnifyingGlass,
  faSliders,
  faTableCellsLarge,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CategoryIcon } from "@/components/icons";
import { Logo } from "@/components/layout/logo";
import { PromoBar } from "@/components/layout/promo-bar";
import { selectCartCount } from "@/lib/features/cart/cart-selectors";
import { categories } from "@/lib/data";
import { useAppSelector } from "@/lib/hooks";
import { cn } from "@/lib/cn";

const quickFilters = [
  { value: "discount", label: "Endirimdə olanlar" },
  { value: "new", label: "Yeni gələnlər" },
  { value: "instock", label: "Stokda olanlar" },
];

function SearchForm({ className }: { className?: string }) {
  const router = useRouter();
  const [value, setValue] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = value.trim();
    router.push(query ? `/search?q=${encodeURIComponent(query)}` : "/");
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cn("relative min-w-0", className)}>
      <FontAwesomeIcon
        icon={faMagnifyingGlass}
        className="pointer-events-none absolute left-3.5 top-1/2 size-[15px] -translate-y-1/2 text-muted"
      />
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Məhsul, brend axtar"
        aria-label="Məhsul və ya brend axtar"
        className="h-10 w-full rounded-[10px] border border-line bg-[#f6f9fd] pl-10 pr-3 text-[13px] text-ink placeholder:text-muted/80 focus:border-brand focus:bg-white focus:outline-none"
      />
    </form>
  );
}

function CategoryMenu() {
  const pathname = usePathname();
  const active = categories.find((category) => pathname === `/category/${category.slug}`);
  const label = active ? active.name : "Kateqoriyalar";

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label={label}
        className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[10px] border border-line px-3 text-[13px] font-medium text-ink transition-colors hover:border-brand hover:text-brand data-[state=open]:border-brand data-[state=open]:text-brand"
      >
        <FontAwesomeIcon icon={faTableCellsLarge} className="size-[15px] sm:hidden" />
        <span className="hidden max-w-[160px] truncate sm:inline">{label}</span>
        <FontAwesomeIcon icon={faChevronDown} className="hidden size-3 sm:block" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={8}
          className="z-50 w-[min(280px,calc(100vw-32px))] rounded-[12px] border border-line bg-white p-1.5 shadow-[0_18px_40px_-20px_rgba(17,37,74,0.45)]"
        >
          {categories.map((category) => (
            <DropdownMenu.Item key={category.slug} asChild>
              <Link
                href={`/category/${category.slug}`}
                className="flex items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-[13px] text-ink outline-none transition-colors data-[highlighted]:bg-pale data-[highlighted]:text-brand"
              >
                <CategoryIcon name={category.icon} className="size-[18px] text-brand" />
                {category.name}
              </Link>
            </DropdownMenu.Item>
          ))}
          <DropdownMenu.Separator className="my-1 h-px bg-line" />
          <DropdownMenu.Item asChild>
            <Link
              href="/#fursatlar"
              className="flex items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-[13px] font-medium text-navy outline-none transition-colors data-[highlighted]:bg-pale"
            >
              Fürsətlər
            </Link>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

function FilterMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label="Filtrlər"
        className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[10px] border border-line px-3 text-[13px] font-medium text-ink transition-colors hover:border-brand hover:text-brand data-[state=open]:border-brand data-[state=open]:text-brand"
      >
        <FontAwesomeIcon icon={faSliders} className="size-[15px]" />
        <span className="hidden lg:inline">Filtrlər</span>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-50 w-[min(240px,calc(100vw-32px))] rounded-[12px] border border-line bg-white p-1.5 shadow-[0_18px_40px_-20px_rgba(17,37,74,0.45)]"
        >
          {quickFilters.map((filter) => (
            <DropdownMenu.Item key={filter.value} asChild>
              <Link
                href={`/search?f=${filter.value}`}
                className="block rounded-[8px] px-2.5 py-2 text-[13px] text-ink outline-none transition-colors data-[highlighted]:bg-pale data-[highlighted]:text-brand"
              >
                {filter.label}
              </Link>
            </DropdownMenu.Item>
          ))}
          <DropdownMenu.Separator className="my-1 h-px bg-line" />
          <DropdownMenu.Item asChild>
            <Link
              href="/search"
              className="block rounded-[8px] px-2.5 py-2 text-[13px] text-muted outline-none transition-colors data-[highlighted]:bg-pale data-[highlighted]:text-brand"
            >
              Filtrləri sıfırla
            </Link>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

export function SiteHeader() {
  const cartCount = useAppSelector(selectCartCount);

  return (
    <header className="relative z-30 bg-white">
      <PromoBar />

      <div className="border-b border-line">
        <div className="container-page flex h-[60px] items-center gap-3 md:h-[76px]">
          <Logo />

          <div className="ml-auto flex items-center gap-0.5 md:gap-1">
            <Link
              href="/favorites"
              aria-label="Seçilmişlər"
              className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-pale hover:text-brand"
            >
              <FontAwesomeIcon icon={faHeart} className="size-[18px]" />
            </Link>
            <Link
              href="/login"
              aria-label="Hesab"
              className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-pale hover:text-brand"
            >
              <FontAwesomeIcon icon={faUser} className="size-[18px]" />
            </Link>
            <Link
              href="/cart"
              aria-label="Səbət"
              className="relative grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-pale hover:text-brand"
            >
              <FontAwesomeIcon icon={faBagShopping} className="size-[18px]" />
              {cartCount > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 grid size-[18px] place-items-center rounded-full bg-gold text-[10px] font-bold leading-none text-ink">
                  {cartCount}
                </span>
              ) : null}
            </Link>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="container-page flex items-center gap-2 py-2.5 md:gap-3">
            <CategoryMenu />
            <SearchForm className="flex-1" />
            <FilterMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
