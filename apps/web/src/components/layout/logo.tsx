import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" className={cn("flex shrink-0 items-center gap-2.5", className)} aria-label="petshop.az ana səhifə">
      <span className="relative grid size-9 place-items-center overflow-hidden rounded-[9px] bg-white md:size-10">
        <Image
          src="/images/logo-mark.png"
          alt=""
          fill
          sizes="40px"
          className="object-contain p-0.5"
          priority
        />
      </span>
      <span
        className={cn(
          "text-[20px] font-extrabold leading-none tracking-[-0.02em] md:text-[22px]",
          tone === "dark" ? "text-navy" : "text-white",
        )}
      >
        petshop.az
      </span>
    </Link>
  );
}
