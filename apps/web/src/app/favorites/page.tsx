import type { Metadata } from "next";
import Link from "next/link";
import { HeartIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Seçilmişlər",
};

export default function FavoritesPage() {
  return (
    <div className="container-page py-10 md:py-14">
      <div className="mx-auto max-w-[520px] rounded-[16px] border border-line bg-white p-8 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-pale text-brand">
          <HeartIcon className="size-6" />
        </span>
        <h1 className="mt-4 text-[22px] font-extrabold text-navy">Seçilmişlər boşdur</h1>
        <p className="mt-2 text-[13px] leading-6 text-muted">
          Bəyəndiyiniz məhsulları ürək ikonuna basaraq burada saxlayın.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex h-11 items-center rounded-[10px] bg-gold px-6 text-sm font-semibold text-ink"
        >
          Alış-verişə başla
        </Link>
      </div>
    </div>
  );
}
