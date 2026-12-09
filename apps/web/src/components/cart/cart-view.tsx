"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { CheckIcon, ChevronRightIcon, MinusIcon, PlusIcon, ShieldIcon, TrashIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { FieldError, FieldLabel, Input } from "@/components/ui/input";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { site } from "@/lib/data";
import { removeItem, setQuantity, clearCart } from "@/lib/features/cart/cart-slice";
import { selectCartItems, selectCartSubtotal } from "@/lib/features/cart/cart-selectors";
import { formatPrice } from "@/lib/format";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { cn } from "@/lib/cn";

type Errors = Partial<Record<"name" | "phone" | "email" | "address", string>>;

const steps = ["Məlumatlar", "Çatdırılma", "Ödəniş"];

export function CartView() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);

  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Bakı");
  const [address, setAddress] = useState("");
  const [delivery, setDelivery] = useState("courier");
  const [payment, setPayment] = useState("card");
  const [errors, setErrors] = useState<Errors>({});
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const discount = promoApplied ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const shipping = subtotal - discount >= site.deliveryThreshold ? 0 : site.shippingFee;
  const total = useMemo(() => subtotal - discount + shipping, [subtotal, discount, shipping]);

  function applyPromo() {
    if (promo.trim().toUpperCase() === "PETSHOP10") {
      setPromoApplied(true);
      setPromoError(null);
      return;
    }
    setPromoApplied(false);
    setPromoError("Promo kod yanlışdır.");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Errors = {};

    if (fullName.trim().length < 3) nextErrors.name = "Ad və soyadı daxil edin.";
    if (!/^\+?\d[\d\s-]{7,}$/.test(phone.trim())) nextErrors.phone = "Telefon nömrəsini düzgün yazın.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) nextErrors.email = "E-poçt ünvanınızı düzgün formatda yazın.";
    if (address.trim().length < 5) nextErrors.address = "Ünvanı yazın.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setOrderNumber(`PS-${Math.floor(10000 + Math.random() * 89999)}`);
    dispatch(clearCart());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (orderNumber) {
    return (
      <div className="container-page py-10 md:py-16">
        <div className="mx-auto max-w-[560px] rounded-[16px] border border-line bg-white p-8 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-success/10 text-success">
            <CheckIcon className="size-6" />
          </span>
          <h1 className="mt-4 text-[24px] font-extrabold text-navy">Sifarişiniz qəbul edildi</h1>
          <p className="mt-2 text-sm text-muted">
            Sifariş nömrəniz <strong className="text-ink">{orderNumber}</strong>. Operator tezliklə sizinlə
            əlaqə saxlayacaq.
          </p>
          <Link href="/" className="mt-6 inline-flex h-11 items-center rounded-[10px] bg-gold px-6 text-sm font-semibold text-ink">
            Ana səhifəyə qayıt
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-6 md:py-8">
      <Breadcrumbs
        items={[{ label: "Ana səhifə", href: "/" }, { label: "Səbət" }, { label: "Sifariş" }]}
      />

      <div className="mt-4">
        <h1 className="text-[26px] font-extrabold tracking-[-0.02em] text-navy md:text-[34px]">Səbət və sifariş</h1>
        <p className="mt-1.5 text-[13px] text-muted">Sifarişinizi yoxlayın və çatdırılma məlumatlarını daxil edin.</p>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-3 lg:gap-8">
        <div className="min-w-0 space-y-5 lg:col-span-2">
          <section className="rounded-[12px] border border-line bg-white p-4 md:p-5">
            <h2 className="text-[15px] font-semibold text-ink">
              Səbətiniz <span className="font-normal text-muted">· {items.length} məhsul</span>
            </h2>

            {items.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-muted">Səbətiniz boşdur.</p>
                <Link href="/category/pisik-qidasi" className="mt-3 inline-block text-[13px] font-semibold text-brand hover:underline">
                  Alış-verişə davam et
                </Link>
              </div>
            ) : (
              <ul className="mt-3 divide-y divide-line">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-3 py-4 first:pt-2">
                    <Link
                      href={`/product/${item.slug}`}
                      className="relative size-16 shrink-0 overflow-hidden rounded-[10px] border border-line bg-pale md:size-20"
                    >
                      <Image src={item.image} alt={item.name} fill sizes="80px" className="object-contain p-1.5" />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link href={`/product/${item.slug}`} className="block truncate text-[13px] font-medium text-ink md:text-sm">
                            {item.name}
                          </Link>
                          <p className="mt-0.5 text-[11px] text-muted">{item.meta}</p>
                        </div>
                        <button
                          type="button"
                          aria-label={`${item.name} səbətdən sil`}
                          onClick={() => dispatch(removeItem(item.id))}
                          className="grid size-7 shrink-0 place-items-center rounded-[6px] text-muted transition-colors hover:bg-pale hover:text-danger"
                        >
                          <TrashIcon className="size-4" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                        <div className="inline-flex h-8 items-center rounded-[8px] border border-line px-1">
                          <button
                            type="button"
                            aria-label="Azalt"
                            onClick={() => dispatch(setQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                            className="grid size-6 place-items-center text-muted hover:text-brand"
                          >
                            <MinusIcon className="size-3.5" />
                          </button>
                          <span className="w-7 text-center text-[13px] font-semibold text-ink">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label="Artır"
                            onClick={() => dispatch(setQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                            className="grid size-6 place-items-center text-muted hover:text-brand"
                          >
                            <PlusIcon className="size-3.5" />
                          </button>
                        </div>
                        <p className="text-[14px] font-bold text-ink">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-2 flex flex-col gap-2 border-t border-line pt-4 sm:flex-row">
              <Input
                value={promo}
                onChange={(event) => setPromo(event.target.value)}
                placeholder="Promo kod"
                aria-label="Promo kod"
                className="h-10 sm:max-w-[240px]"
              />
              <Button variant="outline" size="sm" onClick={applyPromo} className="h-10 shrink-0 sm:px-5">
                Tətbiq et
              </Button>
            </div>
            {promoApplied ? <p className="mt-2 text-[12px] text-success">10% endirim tətbiq olundu.</p> : null}
            {promoError ? <p className="mt-2 text-[12px] text-danger">{promoError}</p> : null}
          </section>

          <form id="checkout-form" onSubmit={handleSubmit} className="rounded-[12px] border border-line bg-white p-4 md:p-5">
            <div className="space-y-3 sm:flex sm:flex-wrap sm:items-center sm:gap-2 sm:space-y-0">
              <h2 className="text-[15px] font-semibold text-ink sm:mr-auto">Sifariş məlumatı</h2>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {steps.map((step, index) => (
                <span
                  key={step}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-[6px] px-2 py-1 text-[11px] font-medium",
                    index === 0 ? "bg-pale text-brand" : "text-muted",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-4 place-items-center rounded-full text-[9px]",
                      index === 0 ? "bg-brand text-white" : "bg-line text-muted",
                    )}
                  >
                    {index + 1}
                  </span>
                  {step}
                </span>
              ))}
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-center gap-2 text-[13px] font-medium text-ink">
                <span className="grid size-4 place-items-center rounded-full border-[5px] border-brand" />
                Əlaqə formunu sifarişlə
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="checkout-name">Ad və soyad</FieldLabel>
                  <Input
                    id="checkout-name"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="Ad və soyadınız"
                    invalid={Boolean(errors.name)}
                    autoComplete="name"
                  />
                  <FieldError>{errors.name}</FieldError>
                </div>
                <div>
                  <FieldLabel htmlFor="checkout-phone">Telefon</FieldLabel>
                  <Input
                    id="checkout-phone"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="+994 __ ___ __ __"
                    invalid={Boolean(errors.phone)}
                    autoComplete="tel"
                    inputMode="tel"
                  />
                  <FieldError>{errors.phone}</FieldError>
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel htmlFor="checkout-email">E-poçt</FieldLabel>
                  <Input
                    id="checkout-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="salam@example.az"
                    invalid={Boolean(errors.email)}
                    autoComplete="email"
                  />
                  <FieldError>{errors.email}</FieldError>
                </div>
              </div>

              <div className="border-t border-line pt-4">
                <p className="text-[13px] font-semibold text-ink">Çatdırılma</p>
                <div className="mt-3 grid gap-4 sm:grid-cols-[180px_1fr]">
                  <div>
                    <FieldLabel htmlFor="checkout-city">Şəhər</FieldLabel>
                    <select
                      id="checkout-city"
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                      className="h-11 w-full rounded-[10px] border border-line bg-white px-3 text-sm text-ink focus:border-brand focus:outline-none"
                    >
                      <option>Bakı</option>
                      <option>Sumqayıt</option>
                      <option>Gəncə</option>
                      <option>Şəki</option>
                    </select>
                  </div>
                  <div>
                    <FieldLabel htmlFor="checkout-address">Ünvan</FieldLabel>
                    <Input
                      id="checkout-address"
                      value={address}
                      onChange={(event) => setAddress(event.target.value)}
                      placeholder="Küçə, ev, mənzil"
                      invalid={Boolean(errors.address)}
                      autoComplete="street-address"
                    />
                    <FieldError>{errors.address}</FieldError>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  {[
                    { value: "courier", label: "Kuryer çatdırılması", price: site.shippingFee },
                    { value: "pickup", label: "Mağazadan götürmə", price: 0 },
                  ].map((option) => (
                    <label key={option.value} className="flex cursor-pointer items-center gap-2.5 text-[13px] text-ink">
                      <input
                        type="radio"
                        name="delivery"
                        value={option.value}
                        checked={delivery === option.value}
                        onChange={() => setDelivery(option.value)}
                        className="size-4 accent-[#2f80ed]"
                      />
                      <span className="flex-1">{option.label}</span>
                      <span className="text-[12px] text-muted">{option.price === 0 ? "Pulsuz" : formatPrice(option.price)}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-line pt-4">
                <p className="text-[13px] font-semibold text-ink">Ödəniş</p>
                <div className="mt-3 space-y-2.5">
                  {[
                    { value: "card", label: "Kartla ödəniş" },
                    { value: "cash", label: "Qapıda nağd" },
                  ].map((option) => (
                    <label key={option.value} className="flex cursor-pointer items-center gap-2.5 text-[13px] text-ink">
                      <input
                        type="radio"
                        name="payment"
                        value={option.value}
                        checked={payment === option.value}
                        onChange={() => setPayment(option.value)}
                        className="size-4 accent-[#2f80ed]"
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </form>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-6 lg:col-span-1">
          <div className="rounded-[12px] border border-line bg-white p-4 md:p-5">
            <h2 className="text-[15px] font-semibold text-ink">Sifariş xülasəsi</h2>

            <dl className="mt-4 space-y-2.5 text-[13px]">
              <div className="flex items-center justify-between">
                <dt className="text-muted">Ara cəm</dt>
                <dd className="font-medium text-ink">{formatPrice(subtotal)}</dd>
              </div>
              {discount > 0 ? (
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Endirim</dt>
                  <dd className="font-medium text-success">−{formatPrice(discount)}</dd>
                </div>
              ) : null}
              <div className="flex items-center justify-between">
                <dt className="text-muted">Çatdırılma</dt>
                <dd className="font-medium text-ink">{shipping === 0 ? "Pulsuz" : formatPrice(shipping)}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-line pt-3">
                <dt className="text-[14px] font-semibold text-ink">Yekun</dt>
                <dd className="text-[18px] font-extrabold text-ink">{formatPrice(total)}</dd>
              </div>
            </dl>

            <Button
              type="submit"
              form="checkout-form"
              size="lg"
              className="mt-4 w-full"
              disabled={items.length === 0}
            >
              Sifarişi tamamla
              <ChevronRightIcon className="size-4" />
            </Button>

            <p className="mt-3 flex items-start gap-2 text-[11px] leading-5 text-muted">
              <ShieldIcon className="mt-0.5 size-4 shrink-0 text-brand" />
              50 ₼-dən yuxarı sifarişlərə çatdırılma pulsuzdur. Ödəniş təhlükəsizdir.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
