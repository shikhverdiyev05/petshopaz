"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { GoogleIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { FieldError, FieldLabel, Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";

type Mode = "login" | "register";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; name?: string }>({});
  const [notice, setNotice] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof errors = {};

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) nextErrors.email = "E-poçt ünvanınızı düzgün formatda yazın.";
    if (password.length < 6) nextErrors.password = "Şifrə ən azı 6 simvol olmalıdır.";
    if (mode === "register" && fullName.trim().length < 3) nextErrors.name = "Ad və soyadı daxil edin.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setNotice(null);
      return;
    }

    setNotice("Demo rejimi: giriş və qeydiyyat backend qoşulandan sonra işləyəcək.");
  }

  return (
    <div className="container-page py-8 md:py-12">
      <div className="mx-auto grid max-w-[1020px] items-stretch gap-5 md:gap-6 lg:grid-cols-2">
        <section className="relative overflow-hidden rounded-[16px] bg-pale p-6 md:p-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Petshop.az keyfiyyət</p>
          <h1 className="mt-3 text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-navy md:text-[34px]">
            Hesabınıza xoş
            <br />
            gəlmisiniz
          </h1>
          <p className="mt-3 max-w-[320px] text-[13px] leading-6 text-muted">
            Sifarişlərinizi, seçilmiş məhsullarınızı və çatdırılma məlumatlarınızı bir yerdə idarə edin.
          </p>

          <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-[12px] md:mt-8">
            <Image
              src="/images/hero-pets.jpg"
              alt="İt və pişik"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        <section className="rounded-[16px] border border-line bg-white p-5 md:p-7">
          <div className="grid grid-cols-2 border-b border-line">
            {(
              [
                { key: "login", label: "Daxil ol" },
                { key: "register", label: "Qeydiyyat" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setMode(tab.key);
                  setErrors({});
                  setNotice(null);
                }}
                className={cn(
                  "-mb-px border-b-2 pb-3 text-[13px] font-semibold transition-colors",
                  mode === tab.key ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <h2 className="text-[17px] font-bold text-ink">
              {mode === "login" ? "Hesaba daxil olun" : "Hesab yaradın"}
            </h2>

            {mode === "register" ? (
              <div>
                <FieldLabel htmlFor="auth-name">Ad və soyad</FieldLabel>
                <Input
                  id="auth-name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Ad və soyadınız"
                  invalid={Boolean(errors.name)}
                  autoComplete="name"
                />
                <FieldError>{errors.name}</FieldError>
              </div>
            ) : null}

            <div>
              <FieldLabel htmlFor="auth-email">E-poçt və ya telefon</FieldLabel>
              <Input
                id="auth-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="salam@example.az"
                invalid={Boolean(errors.email)}
                autoComplete="email"
              />
              <FieldError>{errors.email}</FieldError>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <FieldLabel htmlFor="auth-password">Şifrə</FieldLabel>
                {mode === "login" ? (
                  <Link href="/login" className="mb-1.5 text-[11px] font-medium text-brand hover:underline">
                    Şifrəni unutmusunuz?
                  </Link>
                ) : null}
              </div>
              <Input
                id="auth-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Ən azı 6 simvol"
                invalid={Boolean(errors.password)}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />
              <FieldError>{errors.password}</FieldError>
            </div>

            {mode === "login" ? (
              <label className="flex cursor-pointer items-center gap-2 text-[12px] text-muted">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                  className="size-4 rounded-[4px] accent-[#2f80ed]"
                />
                Məni xatırla
              </label>
            ) : null}

            <Button type="submit" size="lg" className="w-full">
              {mode === "login" ? "Daxil ol" : "Qeydiyyatdan keç"}
            </Button>

            {notice ? (
              <p className="rounded-[8px] bg-pale px-3 py-2 text-[12px] leading-5 text-brand">{notice}</p>
            ) : null}

            <div className="flex items-center gap-3 py-1">
              <span className="h-px flex-1 bg-line" />
              <span className="text-[11px] text-muted">və ya</span>
              <span className="h-px flex-1 bg-line" />
            </div>

            <Button type="button" variant="outline" size="lg" className="w-full">
              <GoogleIcon className="size-[18px]" />
              Google ilə daxil ol
            </Button>

            <p className="text-center text-[12px] text-muted">
              {mode === "login" ? "Hesabınız yoxdur? " : "Hesabınız var? "}
              <button
                type="button"
                onClick={() => setMode(mode === "login" ? "register" : "login")}
                className="font-semibold text-brand hover:underline"
              >
                {mode === "login" ? "Qeydiyyatdan keçin" : "Daxil olun"}
              </button>
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
