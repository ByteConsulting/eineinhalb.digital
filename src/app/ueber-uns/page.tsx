import { ContactTriggerButton } from "@/components/contact-modal";
import {
  Container,
  CtaBand,
  Section,
  SectionHeading,
} from "@/components/sections";
import { BrandLogo } from "@/components/brand-logo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Daniel und Torben: Über 15 Jahre moderne Software-Architektur Nerd-Skills und 15 Jahre Online Marketing Leidenschaft.",
};

export default function AboutPage() {
  return (
    <>
      <Section className="pt-10 sm:pt-14">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-copper">
            Über uns
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-forest sm:text-5xl">
            Wir sind Daniel und Torben.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
            Ihr bekommt über 15 Jahre moderne Software-Architektur-Nerd-Skills
            und 15 Jahre Online-Marketing-Leidenschaft.
          </p>
          <div className="mt-8">
            <ContactTriggerButton preset="default" size="lg">
              Kostenloses Erstgespräch →
            </ContactTriggerButton>
          </div>
        </Container>
      </Section>

      <Section className="bg-sand/60">
        <Container>
          <SectionHeading title="Zwei Nerds in ihrem Bereich" />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
                Online Marketing Strategie & SEO
              </p>
              <h2 className="mt-2 font-display text-3xl text-forest">
                Torben
              </h2>
              <ul className="mt-6 space-y-2.5 text-sm text-ink-soft sm:text-base">
                <li className="flex gap-2">
                  <span className="text-copper">▸</span>
                  <span>ca. 15 Jahre Online Marketing Erfahrung</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-copper">▸</span>
                  <span>davon 4 Jahre Teamleitung</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-copper">▸</span>
                  <span>Diverse Branchen und Kunden / B2B, B2C, E-Commerce</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-copper">▸</span>
                  <span className="italic font-medium text-forest">head of „es kommt drauf an“</span>
                </li>
              </ul>
              <div className="mt-8">
                <ContactTriggerButton preset="torben" variant="outline" size="sm">
                  Online Marketing mit Torben aufräumen →
                </ContactTriggerButton>
              </div>
            </article>

            <article className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
                Software Architektur & Automatisierung
              </p>
              <h2 className="mt-2 font-display text-3xl text-forest">
                Daniel
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                Websites, Schnittstellen und Marketing-Automationen – damit die
                Strategie technisch trägt und Prozesse skalieren.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-ink-soft sm:text-base">
                <li className="flex gap-2">
                  <span className="text-copper">▸</span>
                  <span>Programmierung</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-copper">▸</span>
                  <span>Individuelle Integrationen</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-copper">▸</span>
                  <span>Digitalisierte Marketing-Workflows</span>
                </li>
              </ul>
              <div className="mt-8">
                <ContactTriggerButton preset="daniel" variant="outline" size="sm">
                  Software mit Daniel planen →
                </ContactTriggerButton>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="So arbeiten wir"
            eyebrowVariant="tag"
            title="Expertise aus der Praxis für die Praxis"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Ungeschönte Beratung",
                body: "Ihr bekommt ungefilterte Empfehlungen und konkrete Maßnahmen.",
              },
              {
                title: "Unabhängige Expertise",
                body: "Wir arbeiten ohne Agentur-Overhead und ohne Upselling-Agenda. Wir sagen euch objektiv, welches Setup ihr wirklich braucht.",
              },
              {
                title: "Know-how im eigenen Team",
                body: "Wir bauen Expertise direkt in eurer Marketingabteilung auf.",
              },
              {
                title: "Sparring auf Augenhöhe",
                body: "Wir wissen, warum Projekte scheitern und wie Budgets verbrannt werden. Dieses Wissen teilen wir mit euch.",
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-line pt-5">
                <h3 className="font-display text-2xl text-forest">
                  {item.title}
                </h3>
                <p className="mt-2 text-ink-soft">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
            <BrandLogo href={null} size="lg" />
            <p className="max-w-2xl text-ink-soft">
              <strong className="text-forest">eineinhalb Digital</strong> steht
              für Klarheit zwischen Strategie und Umsetzung – halb Theorie, halb
              Handwerk, ganz Praxis.
            </p>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Lernt uns kennen!"
        lead="Kostenloses Erstgespräch: Wir schauen uns eure Situation an und sagen klar, welche Schritte angegangen werden müssen."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-white/75 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper-deep">
              Torben
            </p>
            <p className="mt-1 text-base font-semibold text-forest">
              Ihr braucht Online-Marketing-Beratung?
            </p>
            <p className="mt-1 text-sm text-ink-soft">Meldet euch bei Torben.</p>
            <ContactTriggerButton preset="torben" className="mt-4 w-full" size="sm">
              Online Marketing mit Torben aufräumen →
            </ContactTriggerButton>
          </div>
          <div className="rounded-xl border border-line bg-white/75 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper-deep">
              Daniel
            </p>
            <p className="mt-1 text-base font-semibold text-forest">
              Ihr braucht Beratung für Software?
            </p>
            <p className="mt-1 text-sm text-ink-soft">Meldet euch bei Daniel.</p>
            <ContactTriggerButton
              preset="daniel"
              variant="outline"
              className="mt-4 w-full"
              size="sm"
            >
              Software mit Daniel planen →
            </ContactTriggerButton>
          </div>
        </div>
      </CtaBand>
    </>
  );
}
