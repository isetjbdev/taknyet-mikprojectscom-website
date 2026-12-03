import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { copy, getService, isLocale, serviceCopy, services, type Locale } from "@/lib/content";

export function generateStaticParams() {
  return ["fr", "en"].flatMap((locale) => services.map((service) => ({ locale, slug: service.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!service || !isLocale(locale)) return {};
  const item = serviceCopy(service, locale);
  return { title: item.title, description: item.summary };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const service = getService(slug);
  if (!service) notFound();
  const t = copy(locale);
  const item = serviceCopy(service, locale);
  const others = services.filter((entry) => entry.slug !== slug).slice(0, 3);

  return (
    <article>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <Link href={`/${locale}/services`} className="text-sm text-muted-foreground hover:text-primary">
            ← {t.backServices}
          </Link>
          <h1 className="font-display mt-4 text-4xl text-primary sm:text-5xl">{item.title}</h1>
          <p className="mt-5 text-lg text-muted-foreground">{item.lead}</p>
          <Link href={`/${locale}/contact`} className={cn(buttonVariants(), "mt-8 h-11 px-5")}>
            {t.discuss}
          </Link>
        </div>
        <Image
          src={service.image}
          alt={service.imageAlt[locale]}
          width={1600}
          height={900}
          priority
          className="aspect-[16/9] w-full rounded-3xl object-cover"
        />
      </div>
      <div className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
          {item.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl text-primary">{section.heading}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="font-display text-3xl text-primary">{t.outcomes}</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {item.outcomes.map((outcome) => (
            <li key={outcome} className="rounded-xl border border-border bg-background px-4 py-3 text-sm">
              {outcome}
            </li>
          ))}
        </ul>
        <h2 className="font-display mt-14 text-2xl text-primary">{t.otherServices}</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {others.map((entry) => (
            <li key={entry.slug}>
              <Link href={`/${locale}/services/${entry.slug}`} className="block rounded-xl border border-border p-4 hover:bg-secondary">
                <span className="font-display text-xl text-primary">{serviceCopy(entry, locale).nav}</span>
                <span className="mt-2 block text-sm text-muted-foreground">{serviceCopy(entry, locale).summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
