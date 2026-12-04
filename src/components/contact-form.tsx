"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { copy, type Locale } from "@/lib/content";

type Fields = { name: string; company: string; email: string; message: string };

const empty: Fields = { name: "", company: "", email: "", message: "" };

export function ContactForm({ locale }: { locale: Locale }) {
  const t = copy(locale);
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next: Partial<Record<keyof Fields, string>> = {};
    if (fields.name.trim().length < 2) next.name = t.errorName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) next.email = t.errorEmail;
    if (fields.message.trim().length < 12) next.message = t.errorMessage;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    setPending(false);
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-[32px] bg-card p-6 shadow-[0_18px_50px_-32px_rgba(42,47,110,0.45)] sm:p-8" role="status">
        <h2 className="font-display text-3xl text-primary">{t.formSuccessTitle}</h2>
        <p className="mt-3 text-muted-foreground">{t.formSuccess}</p>
        <Button
          className="mt-6 h-10 rounded-full px-4"
          variant="outline"
          onClick={() => {
            setSent(false);
            setFields(empty);
          }}
        >
          {t.formAnother}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-[32px] bg-card p-6 shadow-[0_18px_50px_-32px_rgba(42,47,110,0.45)] sm:p-8" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">{t.formName}</Label>
          <Input
            id="name"
            name="name"
            value={fields.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            className="h-10"
          />
          {errors.name ? <p className="text-sm text-destructive">{errors.name}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">{t.formCompany}</Label>
          <Input
            id="company"
            name="company"
            value={fields.company}
            onChange={(event) => update("company", event.target.value)}
            className="h-10"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">{t.formEmail}</Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={fields.email}
          onChange={(event) => update("email", event.target.value)}
          aria-invalid={Boolean(errors.email)}
          className="h-10"
        />
        {errors.email ? <p className="text-sm text-destructive">{errors.email}</p> : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">{t.formMessage}</Label>
        <Textarea
          id="message"
          name="message"
          rows={6}
          placeholder={t.formMessageHint}
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? <p className="text-sm text-destructive">{errors.message}</p> : null}
      </div>
      <Button type="submit" className="h-11 rounded-full px-5" disabled={pending}>
        {pending ? t.formSending : t.formSubmit}
      </Button>
    </form>
  );
}
