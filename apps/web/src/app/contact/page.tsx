import type { Metadata } from "next";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactForm } from "@/components/contact/contact-form";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Əlaqə və haqqımızda",
};

export default function ContactPage() {
  return (
    <div className="container-page py-6 md:py-8">
      <Breadcrumbs items={[{ label: "Ana səhifə", href: "/" }, { label: "Əlaqə və haqqımızda" }]} />

      <div className="mt-4">
        <h1 className="text-[26px] font-extrabold tracking-[-0.02em] text-navy md:text-[34px]">
          Əlaqə və haqqımızda
        </h1>
        <p className="mt-1.5 max-w-[560px] text-[13px] leading-6 text-muted">
          Məhsullar və ya sifarişlə bağlı suallarınız üçün bizə yazın. Komandamız hər gün 10:00–19:00
          arası cavab verir.
        </p>
      </div>

      <div className="mt-6 grid items-start gap-5 lg:grid-cols-2 lg:gap-6">
        <section className="rounded-[12px] border border-line bg-white p-5 md:p-6">
          <h2 className="text-[17px] font-bold text-ink">Petshop.az haqqında</h2>
          <p className="mt-2.5 text-[13px] leading-6 text-muted">
            Biz keyfiyyətli yem, oyuncaq və baxım məhsullarını əlverişli qiymətə, sürətli və etibarlı
            şəkildə çatdırırıq. Bütün məhsullar rəsmi təchizatçılardan alınır.
          </p>

          <div className="mt-5 border-t border-line pt-5">
            <h3 className="text-[13px] font-semibold text-ink">Ünvan və iş saatları</h3>
            <ul className="mt-3 space-y-3 text-[13px] text-muted">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>{site.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>{site.hours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-brand">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MailIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                <a href={`mailto:${site.email}`} className="hover:text-brand">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="relative mt-5 h-48 overflow-hidden rounded-[12px] bg-pale">
            <svg viewBox="0 0 400 200" aria-hidden="true" className="absolute inset-0 h-full w-full">
              <g stroke="#ffffff" strokeWidth="7" fill="none" opacity="0.9">
                <path d="M-10 60 L140 90 L250 60 L410 100" />
                <path d="M60 -10 L90 120 L60 210" />
                <path d="M210 -10 L240 90 L210 210" />
                <path d="M-10 160 L160 140 L300 165 L410 150" />
              </g>
              <g stroke="#c9defb" strokeWidth="2" fill="none" opacity="0.9">
                <path d="M-10 60 L140 90 L250 60 L410 100" />
                <path d="M60 -10 L90 120 L60 210" />
                <path d="M210 -10 L240 90 L210 210" />
                <path d="M-10 160 L160 140 L300 165 L410 150" />
              </g>
            </svg>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="grid size-11 place-items-center rounded-full bg-navy text-white shadow-[0_10px_24px_-10px_rgba(17,37,74,0.6)]">
                <MapPinIcon className="size-5" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-white/85 px-3 py-2 text-[11px] backdrop-blur">
              <span className="text-muted">Bakı, Azərbaycan</span>
              <a
                href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`}
                className="font-semibold text-brand hover:underline"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="rounded-[12px] border border-line bg-white p-5 md:p-6">
          <h2 className="text-[17px] font-bold text-ink">Bizə mesaj yazın</h2>
          <p className="mt-1.5 text-[13px] text-muted">Formu doldurun, komandamız tezliklə cavab verəcək.</p>
          <div className="mt-5">
            <ContactForm />
          </div>
        </section>
      </div>
    </div>
  );
}
