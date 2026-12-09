import Link from "next/link";
import { FacebookIcon, InstagramIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { Logo } from "@/components/layout/logo";
import { site } from "@/lib/data";

const shopLinks = [
  { href: "/category/it-qidasi", label: "Kateqoriyalar" },
  { href: "/#yeni", label: "Yeni məhsullar" },
  { href: "/#fursatlar", label: "Fürsətlər" },
];

const helpLinks = [
  { href: "/contact", label: "Çatdırılma" },
  { href: "/contact", label: "Qaytarma" },
  { href: "/contact", label: "Tez-tez verilən suallar" },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-deep text-white/70">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-8">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-[260px] text-[13px] leading-6">
            Ev heyvanları üçün yem, oyuncaq və baxım məhsulları. Sifarişinizi bir gündə çatdırırıq.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="grid size-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand"
            >
              <InstagramIcon className="size-[18px]" />
            </a>
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              className="grid size-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand"
            >
              <FacebookIcon className="size-[18px]" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white">Mağaza</h2>
          <ul className="mt-4 space-y-2.5 text-[13px]">
            {shopLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white">Kömək</h2>
          <ul className="mt-4 space-y-2.5 text-[13px]">
            {helpLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white">Əlaqə</h2>
          <ul className="mt-4 space-y-2.5 text-[13px]">
            <li className="flex items-start gap-2.5">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-white/60" />
              <span>{site.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MailIcon className="mt-0.5 size-4 shrink-0 text-white/60" />
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <PhoneIcon className="mt-0.5 size-4 shrink-0 text-white/60" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-white">
                {site.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-navy/50">
        <div className="container-page flex flex-col gap-1.5 py-4 text-[12px] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Petshop.az · Bütün hüquqlar qorunur.</p>
          <p className="text-white/50">Bakı, Azərbaycan</p>
        </div>
      </div>
    </footer>
  );
}
