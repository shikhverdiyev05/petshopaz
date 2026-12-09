"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  BagIcon,
  CategoryIcon,
  ChevronDownIcon,
  HeartIcon,
  SearchIcon,
  UserIcon,
} from "@/components/icons";
import { Logo } from "@/components/layout/logo";
import { PromoBar } from "@/components/layout/promo-bar";
import { selectCartCount } from "@/lib/features/cart/cart-selectors";
import { categories } from "@/lib/data";
import { useAppSelector } from "@/lib/hooks";
import { cn } from "@/lib/cn";

const navLinks = [
  { href: "/category/it-qidasi", label: "İt" },
  { href: "/category/pisik-qidasi", label: "Pişik" },
  { href: "/category/qus", label: "Quş" },
  { href: "/category/baliq", label: "Balıq" },
  { href: "/category/gemirici", label: "Gəmiricilər" },
  { href: "/#fursatlar", label: "Fürsətlər", desktopOnly: true },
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
    <form role="search" onSubmit={handleSubmit} className={cn("relative", className)}>
      <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted" />
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Məhsul və ya brend axtar"
        aria-label="Məhsul və ya brend axtar"
        className="h-10 w-full rounded-[10px] border border-line bg-[#f6f9fd] pl-10 pr-3 text-[13px] text-ink placeholder:text-muted/80 focus:border-brand focus:bg-white focus:outline-none"
      />
    </form>
  );
}

export function SiteHeader() {
  const cartCount = useAppSelector(selectCartCount);

  return (
    <header className="relative z-30 bg-white">
      <PromoBar />

      <div className="border-b border-line">
        <div className="container-page flex h-[60px] items-center gap-3 md:h-[76px] md:gap-6">
          <Logo />

          <SearchForm className="hidden max-w-[560px] flex-1 md:block" />

          <div className="ml-auto flex items-center gap-0.5 md:gap-1">
            <Link
              href="/favorites"
              aria-label="Seçilmişlər"
              className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-pale hover:text-brand"
            >
              <HeartIcon className="size-5" />
            </Link>
            <Link
              href="/login"
              aria-label="Hesab"
              className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-pale hover:text-brand"
            >
              <UserIcon className="size-5" />
            </Link>
            <Link
              href="/cart"
              aria-label="Səbət"
              className="relative grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-pale hover:text-brand"
            >
              <BagIcon className="size-5" />
              {cartCount > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 grid size-[18px] place-items-center rounded-full bg-gold text-[10px] font-bold leading-none text-ink">
                  {cartCount}
                </span>
              ) : null}
            </Link>
          </div>
        </div>

        <div className="container-page pb-3 md:hidden">
          <SearchForm />
        </div>

        <nav aria-label="Kateqoriyalar" className="border-t border-line">
          <div className="container-page flex items-center gap-3 overflow-x-auto py-2.5 sm:gap-4 md:gap-7 [scrollbar-width:none]">
            <DropdownMenu.Root>
              <DropdownMenu.Trigger className="inline-flex shrink-0 items-center gap-2 rounded-[8px] border border-line px-2.5 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-brand hover:text-brand data-[state=open]:border-brand data-[state=open]:text-brand">
                <span className="md:hidden">Hamısı</span>
                <span className="hidden md:inline">Kateqoriyalar</span>
                <ChevronDownIcon className="size-4" />
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="start"
                  sideOffset={8}
                  className="z-50 w-56 rounded-[12px] border border-line bg-white p-1.5 shadow-[0_18px_40px_-20px_rgba(17,37,74,0.45)]"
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
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "shrink-0 whitespace-nowrap text-[12.5px] font-medium text-ink transition-colors hover:text-brand md:text-sm",
                  "desktopOnly" in link && link.desktopOnly ? "hidden sm:block" : undefined,
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
