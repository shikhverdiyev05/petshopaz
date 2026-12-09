import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRightIcon,
  CategoryIcon,
  ReturnIcon,
  ShieldIcon,
  StarIcon,
  SupportIcon,
  TruckIcon,
} from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import type { Category } from "@/lib/data";
import { formatCount } from "@/lib/format";

export function SectionHeading({
  title,
  subtitle,
  id,
}: {
  title: string;
  subtitle?: string;
  id?: string;
}) {
  return (
    <div className="mt-10 md:mt-14" id={id}>
      <h2 className="text-[22px] font-bold tracking-[-0.01em] text-ink md:text-[26px]">{title}</h2>
      {subtitle ? <p className="mt-1 text-[13px] text-muted md:text-sm">{subtitle}</p> : null}
    </div>
  );
}

export function Hero() {
  return (
    <section className="container-page">
      <div className="mt-4 overflow-hidden rounded-[16px] bg-pale md:mt-6">
        <div className="grid items-stretch md:grid-cols-2">
          <div className="px-5 py-8 sm:px-8 md:py-12 lg:px-12 lg:py-16">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand md:text-[11px]">
              Petshop.az · Keyfiyyət zəmanəti
            </p>
            <h1 className="mt-3 text-[30px] font-extrabold leading-[1.08] tracking-[-0.025em] text-navy sm:text-[38px] lg:text-[46px]">
              Dostunuz üçün
              <br />
              ən yaxşısı
            </h1>
            <p className="mt-4 max-w-[400px] text-[13px] leading-6 text-muted md:text-sm">
              Yemlərdən oyuncağa qədər ev heyvanınız üçün lazım olan hər şey bir yerdə. Sifarişinizi
              1 gün ərzində çatdırırıq.
            </p>
            <Link
              href="/category/pisik-qidasi"
              className={buttonClass("primary", "lg", "mt-6 md:mt-8")}
            >
              İndi alış-veriş et
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>

          <div className="relative min-h-[220px] sm:min-h-[280px] md:min-h-[400px]">
            <Image
              src="/images/hero-pets.jpg"
              alt="Qızıl it və boz pişik"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <div className="mt-5 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 md:mt-6 md:gap-4">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/category/${category.slug}`}
          className="group flex items-center gap-3 rounded-[12px] border border-line bg-white p-4 transition-colors hover:border-brand/50 hover:bg-pale/40"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-pale text-brand transition-colors group-hover:bg-brand group-hover:text-white">
            <CategoryIcon name={category.icon} className="size-[22px]" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-ink">{category.shortName}</span>
            <span className="mt-0.5 block text-[11px] text-muted">{formatCount(category.productCount)} məhsul</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export function ProductGrid({ children }: { children: ReactNode }) {
  return <div className="mt-5 grid grid-cols-2 gap-2.5 md:mt-6 md:gap-5 lg:grid-cols-4">{children}</div>;
}

export function PromoBanner() {
  return (
    <section id="fursatlar" className="container-page mt-8 md:mt-12">
      <div className="flex flex-col gap-4 rounded-[12px] bg-navy px-5 py-5 md:flex-row md:items-center md:justify-between md:px-8 md:py-7">
        <div>
          <h2 className="text-[19px] font-bold leading-tight text-white md:text-[26px]">
            Seçilmiş oyuncaqlara 20% endirim
          </h2>
          <p className="mt-1.5 text-[12px] text-white/70 md:text-[13px]">
            Yeni oyuncaqlar artıq mağazada. Fürsəti qaçırmayın.
          </p>
        </div>
        <Link
          href="/category/oyuncaqlar"
          className={buttonClass("white", "md", "shrink-0 self-start md:self-auto")}
        >
          Fürsətlərə bax
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </section>
  );
}

const features = [
  { icon: TruckIcon, title: "Sürətli çatdırılma", text: "Bakı daxili 1 gün" },
  { icon: ShieldIcon, title: "Keyfiyyət zəmanəti", text: "Yalnız orijinal məhsullar" },
  { icon: ReturnIcon, title: "Asan qaytarma", text: "14 gün ərzində" },
  { icon: SupportIcon, title: "Müştəri dəstəyi", text: "Hər gün 10:00–19:00" },
];

export function FeatureStrip() {
  return (
    <section className="container-page mt-10 md:mt-14">
      <div className="grid grid-cols-2 gap-x-4 gap-y-7 border-y border-line py-8 md:grid-cols-4 md:py-9">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-pale text-brand">
              <Icon className="size-5" />
            </span>
            <div>
              <p className="text-[13px] font-semibold text-ink md:text-sm">{title}</p>
              <p className="mt-0.5 text-[11px] text-muted md:text-[12px]">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Testimonials({
  items,
}: {
  items: Array<{ name: string; text: string; rating: number }>;
}) {
  return (
    <section className="container-page mt-10 md:mt-14">
      <h2 className="text-[22px] font-bold tracking-[-0.01em] text-ink md:text-[26px]">Müştəri rəyləri</h2>
      <div className="mt-5 grid gap-3 md:mt-6 md:grid-cols-3 md:gap-5">
        {items.map((item) => (
          <figure key={item.name} className="flex h-full flex-col rounded-[12px] border border-line bg-white p-5">
            <div className="flex items-center gap-0.5 text-gold">
              {[0, 1, 2, 3, 4].map((index) => (
                <StarIcon key={index} className={index < item.rating ? "size-4" : "size-4 text-line"} />
              ))}
            </div>
            <blockquote className="mt-3 flex-1 text-[13px] leading-6 text-muted">{item.text}</blockquote>
            <figcaption className="mt-4 text-[13px] font-semibold text-ink">{item.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
