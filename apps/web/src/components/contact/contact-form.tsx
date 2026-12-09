"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { FieldError, FieldLabel, Input, Textarea } from "@/components/ui/input";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Errors = {};

    if (name.trim().length < 3) nextErrors.name = "Ad və soyadı daxil edin.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) nextErrors.email = "E-poçt ünvanınızı düzgün formatda yazın.";
    if (subject.trim().length < 3) nextErrors.subject = "Mövzunu yazın.";
    if (message.trim().length < 10) nextErrors.message = "Mesaj ən azı 10 simvol olmalıdır.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSent(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {sent ? (
        <p className="rounded-[8px] bg-success/10 px-3 py-2.5 text-[12px] leading-5 text-success">
          Mesajınız göndərildi. Tezliklə sizinlə əlaqə saxlayacağıq.
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="contact-name">Ad və soyad</FieldLabel>
          <Input
            id="contact-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ad və soyadınız"
            invalid={Boolean(errors.name)}
            autoComplete="name"
          />
          <FieldError>{errors.name}</FieldError>
        </div>
        <div>
          <FieldLabel htmlFor="contact-email">E-poçt</FieldLabel>
          <Input
            id="contact-email"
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

      <div>
        <FieldLabel htmlFor="contact-subject">Mövzu</FieldLabel>
        <Input
          id="contact-subject"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          placeholder="Mesajınızın mövzusu"
          invalid={Boolean(errors.subject)}
        />
        <FieldError>{errors.subject}</FieldError>
      </div>

      <div>
        <FieldLabel htmlFor="contact-message">Mesaj</FieldLabel>
        <Textarea
          id="contact-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Sualınızı və ya təklifinizi yazın"
          invalid={Boolean(errors.message)}
        />
        <FieldError>{errors.message}</FieldError>
      </div>

      <Button type="submit" size="lg" className="w-full">
        Mesajı göndər
      </Button>
    </form>
  );
}
