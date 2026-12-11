import { Button } from "@/components/ui/button";
import { cn, formatEuro } from "@/lib/utils";
import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-20 lg:py-24", className)}>
      {children}
    </section>
  );
}

export function Eyebrow({
  children,
  variant = "text",
}: {
  children: ReactNode;
  variant?: "text" | "tag";
}) {
  if (variant === "tag") {
    return (
      <span className="inline-block rounded-md bg-forest/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest">
        {children}
      </span>
    );
  }
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-copper">
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  eyebrowVariant = "text",
  title,
  lead,
  align = "left",
}: {
  eyebrow?: string;
  eyebrowVariant?: "text" | "tag";
  title: string;
  lead?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-3xl text-center")}>
      {eyebrow ? <Eyebrow variant={eyebrowVariant}>{eyebrow}</Eyebrow> : null}
      <h2
        className={cn(
          "font-display text-3xl leading-tight text-forest sm:text-4xl",
          eyebrow && "mt-3",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
          {lead}
        </p>
      ) : null}
    </div>
  );
}

export function CtaBand({
  title = "Lass uns den Blindflug beenden",
  lead = "Kostenloses Erstgespräch – wir schauen uns eure Situation an und sagen klar, was als Nächstes Sinn ergibt.",
  signoff,
  primaryHref = "/kontakt",
  primaryLabel = "Erstgespräch vereinbaren",
  secondaryHref,
  secondaryLabel,
  children,
}: {
  title?: string;
  lead?: string;
  signoff?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  children?: ReactNode;
}) {
  return (
    <Section className="pb-24 pt-8">
      <Container>
        <div className="relative overflow-hidden border border-line bg-cream px-6 py-12 sm:px-12 sm:py-14">
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-copper/15 blur-3xl"
            aria-hidden
          />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl text-forest sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base text-ink-soft sm:text-lg">{lead}</p>
            {signoff ? (
              <p className="mt-4 font-display text-lg text-copper-deep whitespace-pre-line">
                {signoff}
              </p>
            ) : null}
            {children ? (
              <div className="mt-8">{children}</div>
            ) : (
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={primaryHref} size="lg">
                  {primaryLabel}
                </Button>
                {secondaryHref && secondaryLabel ? (
                  <Button href={secondaryHref} variant="outline" size="lg">
                    {secondaryLabel}
                  </Button>
                ) : null}
              </div>
            )}
          </div>
          <div className="absolute bottom-0 left-0 h-1 w-full origin-left bg-copper draw-line" />
        </div>
      </Container>
    </Section>
  );
}

export function PriceCard({
  name,
  priceFrom,
  unit,
  duration,
  summary,
  forWhom,
  includes,
  featured = false,
  href = "/kontakt",
}: {
  name: string;
  priceFrom: number;
  unit: string;
  duration: string;
  summary: string;
  forWhom: string;
  includes: string[];
  featured?: boolean;
  href?: string;
}) {
  return (
    <article
      className={cn(
        "card-lift flex h-full flex-col border p-6 sm:p-7",
        featured
          ? "border-forest bg-forest text-mist"
          : "border-line bg-cream hover:border-copper/50",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3
          className={cn(
            "font-display text-2xl",
            featured ? "text-white" : "text-forest",
          )}
        >
          {name}
        </h3>
        {featured ? (
          <span className="bg-amber px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-forest-deep">
            Empfohlen
          </span>
        ) : null}
      </div>
      <p className={cn("mt-4 text-sm leading-relaxed", featured ? "text-mist/80" : "text-ink-soft")}>
        {summary}
      </p>
      <p className="mt-6">
        <span className="font-display text-4xl tracking-tight">
          ab {formatEuro(priceFrom)}
        </span>
        <span className={cn("ml-2 text-sm", featured ? "text-mist/70" : "text-ink-soft")}>
          / {unit}
        </span>
      </p>
      <p className={cn("mt-1 text-xs uppercase tracking-[0.16em]", featured ? "text-amber-soft" : "text-copper-deep")}>
        Laufzeit {duration}
      </p>
      <p className={cn("mt-5 text-sm", featured ? "text-mist/75" : "text-ink-soft")}>
        <strong className={featured ? "text-white" : "text-forest"}>Für wen:</strong>{" "}
        {forWhom}
      </p>
      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {includes.map((item) => (
          <li key={item} className="flex gap-2">
            <span className={featured ? "text-amber-soft" : "text-forest"} aria-hidden>
              ▸
            </span>
            <span className={featured ? "text-mist/85" : "text-ink-soft"}>{item}</span>
          </li>
        ))}
      </ul>
      <Button
        href={href}
        className="mt-8 w-full"
        variant={featured ? "primary" : "outline"}
      >
        Unverbindlich anfragen
      </Button>
    </article>
  );
}

export function LinkTile({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group block border-b border-line py-6 transition hover:border-copper"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl text-forest transition group-hover:text-copper-deep">
          {title}
        </h3>
        <span className="text-copper transition group-hover:translate-x-1">→</span>
      </div>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
        {description}
      </p>
    </Link>
  );
}

export function CheckList({
  items,
  tone = "default",
}: {
  items: string[];
  tone?: "default" | "light";
}) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm sm:text-base">
          <span
            className={cn(
              "mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center text-[11px] font-bold",
              tone === "light"
                ? "bg-white/15 text-amber-soft"
                : "bg-forest/10 text-forest",
            )}
          >
            ✓
          </span>
          <span className={tone === "light" ? "text-white/85" : "text-ink-soft"}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ScribbleUnderline({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-block", className)}>
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 220 14"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-copper/75"
      >
        <path
          d="M2 9.5C52 3.5 148 2.5 218 8.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M18 12C76 7.5 152 7 204 10.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
      </svg>
    </span>
  );
}

export function ScribbleQuoteBox({
  quote,
  author,
  children,
  className,
}: {
  quote: string;
  author?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <blockquote
      className={cn(
        "relative border-l-4 border-copper bg-sand/70 px-6 py-7 sm:px-8 sm:py-8",
        className,
      )}
    >
      <svg
        viewBox="0 0 36 28"
        fill="none"
        aria-hidden="true"
        className="mb-3 h-6 w-8 text-copper/80"
      >
        <path
          d="M4 22C4 14 7.5 8.5 14 4M19 22C19 14 22.5 8.5 29 4"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="9" cy="21" r="3" stroke="currentColor" strokeWidth="2" />
        <circle cx="24" cy="21" r="3" stroke="currentColor" strokeWidth="2" />
      </svg>
      <p className="font-display text-2xl leading-snug text-forest sm:text-3xl">
        „{quote}“
      </p>
      {children ? (
        <div className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
          {children}
        </div>
      ) : null}
      {author ? (
        <footer className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-copper-deep">
          — {author}
        </footer>
      ) : null}
    </blockquote>
  );
}
