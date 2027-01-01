import { BrandGeometry } from "@/components/brand-geometry";
import { BrandLogo } from "@/components/brand-logo";
import { ContactTriggerButton } from "@/components/contact-modal";
import {
  CheckList,
  Container,
  CtaBand,
  ScribbleQuoteBox,
  ScribbleUnderline,
  Section,
  SectionHeading,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online Marketing Beratung & Umsetzung",
  description: site.description,
};

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-plane">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[50%] lg:block">
          <BrandGeometry className="float-soft absolute -right-8 top-1/2 h-[min(60vh,460px)] w-auto -translate-y-1/2 opacity-90" />
        </div>

        <Container className="relative flex flex-col justify-center pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14">
          <div className="max-w-2xl">
            <div className="reveal">
              <BrandLogo href={null} size="hero" priority />
            </div>

            <h1 className="reveal reveal-delay-1 mt-8 font-display text-[clamp(2.2rem,5.5vw,3.6rem)] leading-[1.06] text-forest text-balance">
              Digitale <ScribbleUnderline>Klarheit</ScribbleUnderline> für euer
              Unternehmen.
            </h1>

            <p className="reveal reveal-delay-2 mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Online Marketing und moderne Software-Architektur für echten Impact.
            </p>

            <div className="reveal reveal-delay-3 mt-8 flex flex-wrap gap-3">
              <ContactTriggerButton preset="default" size="lg">
                Kostenloses Erstgespräch →
              </ContactTriggerButton>
              <Button href="/online-marketing/audit" variant="outline" size="lg">
                Zum OM Audit
              </Button>
            </div>
          </div>

          <div className="reveal reveal-delay-2 mt-10 lg:hidden">
            <BrandGeometry className="mx-auto h-40 w-full max-w-md opacity-90" />
          </div>
        </Container>

        <div className="h-1 origin-left bg-copper draw-line" />
      </section>

      <Section className="bg-sand/50">
        <Container>
          <SectionHeading
            eyebrow="Zwei klare Wege"
            eyebrowVariant="tag"
            title="Wie wir euch unterstützen"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="card-lift flex flex-col justify-between rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl text-forest">
                  Nutzerorientiertes Online Marketing
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                  Wir übersetzen Ziele in klare Roadmaps, mit strategischem
                  Fundament für mehr Wirkung und bauen das nötige Know-how direkt
                  in eurer Abteilung auf.
                </p>
              </div>
              <div className="mt-6">
                <Button href="/online-marketing/strategie" size="md">
                  Online Marketing aufräumen! →
                </Button>
              </div>
            </div>

            <div className="card-lift flex flex-col justify-between rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl text-forest">
                  Software Architektur
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                  Euer Sparringspartner für komplexe IT-Herausforderungen,
                  Software-Konzepte und reibungslose Schnittstellen.
                </p>
              </div>
              <div className="mt-6">
                <Button href="/code" variant="outline" size="md">
                  Software Konzepte upgraden! →
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Ausgangslage"
            eyebrowVariant="tag"
            title="Kommt euch das bekannt vor?"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              "Euer Marketing ist mehr kurzfristig als langfristig, strategisch.",
              "Die Website ist schon alt, Zeit für einen Relaunch.",
              "Social Media funktioniert bei uns nicht.",
            ].map((pain) => (
              <div
                key={pain}
                className="card-lift rounded-2xl border border-line bg-paper p-6"
              >
                <span className="text-copper-deep" aria-hidden="true">
                  ▸
                </span>
                <p className="mt-2 font-display text-lg leading-snug text-forest">
                  „{pain}“
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-line bg-sand/70 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep">
              Infobox
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-lg">
              Erfolgreiches Online Marketing ist nicht der LinkedIn-Post oder das
              grüne SEO-Häkchen. Einzelne Maßnahmen erzielen keine Wirkung, nur
              das geplante Zusammenspiel bringt Erfolg.
            </p>
            <p className="mt-3 font-semibold text-forest">
              Wenn sich Online Marketing anfühlt wie Blindflug, dann fehlt die
              Klarheit.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="bg-sand/40">
        <Container>
          <ScribbleQuoteBox quote="Seid ihr bereit für tiefe Analysen, neue Prozesse und andere Blickwinkel?">
            <p>
              Keine Low Hanging Fruits, Quick Wins und asap, sondern eine
              strategische Grundlage und langfristige Erfolge.
            </p>
            <div className="mt-6">
              <ContactTriggerButton preset="default" size="md">
                Kostenloses Erstgespräch →
              </ContactTriggerButton>
            </div>
          </ScribbleQuoteBox>
        </Container>
      </Section>

      <Section className="bg-band-forest text-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-soft">
                Für wen
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">
                Für wen wir arbeiten
              </h2>
              <div className="mt-5 space-y-2.5 text-white/85">
                <p>Wenn ihr endlich einen klaren Plan für echte Ergebnisse wollt.</p>
                <p>Wenn ihr Marketing nicht als Side-Quest betrachtet.</p>
                <p>Wenn ihr Entscheidungen datenbasierter treffen wollt.</p>
              </div>
            </div>
            <CheckList
              tone="light"
              items={[
                "Ihr seid Marketingleitung, CMO oder Online Marketing Manager.",
                "Ihr habt den Wunsch nach Input, Impulsen und Skill-Erweiterung.",
                "Ihr sucht nicht nach Full-Service, ihr braucht gezielten Deep Dive.",
              ]}
            />
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Lasst uns den Blindflug beenden"
        lead="Kostenloses Erstgespräch – wir schauen uns eure Situation an und sagen klar, welche Schritte angegangen werden müssen."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-white/75 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper-deep">
              Torben
            </p>
            <p className="mt-1 text-base font-semibold text-forest">
              Ihr braucht Online Marketing Beratung?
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
