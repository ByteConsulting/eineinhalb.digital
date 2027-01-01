import { ContactTriggerButton } from "@/components/contact-modal";
import {
  Container,
  CtaBand,
  LinkTile,
  Section,
  SectionHeading,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online Marketing Beratung",
  description:
    "Einmalig oder langfristig? Online Marketing Beratung, die zu euch passt: Audits, Strategie, SEO/GEO, Relaunch und Workshops.",
};

const cycleSteps = [
  {
    title: "Verstehen",
    body: "Wir werten Daten und KPIs aus, befragen eure Kundschaft und zeichnen die Customer Journey nach.",
  },
  {
    title: "Ausrichten",
    body: "Daraus entwickeln wir die Strategie für Website, Content und Social Media.",
  },
  {
    title: "Aufbauen",
    body: "Wir etablieren Prozesse und Workflows, die in eurem Team funktionieren.",
  },
  {
    title: "Verbessern",
    body: "Wir testen, messen und passen an, bis die Maßnahmen wirken.",
  },
];

export default function OnlineMarketingPage() {
  return (
    <>
      <Section className="pb-6 pt-10 sm:pt-14">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-copper-deep">
            Einmalig oder langfristig?
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl leading-tight text-forest sm:text-5xl">
            Online Marketing Beratung, die zu euch passt
          </h1>
        </Container>
      </Section>

      <Section className="pt-6">
        <Container>
          <SectionHeading
            eyebrow="Einstiegslösungen"
            eyebrowVariant="tag"
            title="Erst den Ist-Zustand verstehen"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Link
              href="/online-marketing/audit"
              className="card-lift group flex flex-col justify-between rounded-2xl border border-line bg-paper p-6 sm:p-8 hover:border-copper/60"
            >
              <div>
                <span className="inline-block rounded bg-forest/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-forest">
                  Einmalig
                </span>
                <h3 className="mt-4 font-display text-2xl text-forest group-hover:text-copper-deep">
                  Online Marketing Audit
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                  Überblick über die aktuelle Situation im Online Marketing –
                  datenbasierte Grundlage für Entscheidungen, Ressourcen und Ziele.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-copper-deep">
                Details ansehen →
              </span>
            </Link>

            <Link
              href="/online-marketing/seo-audit"
              className="card-lift group flex flex-col justify-between rounded-2xl border border-line bg-paper p-6 sm:p-8 hover:border-copper/60"
            >
              <div>
                <span className="inline-block rounded bg-forest/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-forest">
                  Einmalig
                </span>
                <h3 className="mt-4 font-display text-2xl text-forest group-hover:text-copper-deep">
                  SEO/GEO &amp; Content Audit
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                  Organische Sichtbarkeit und Content isoliert und ehrlich unter die
                  Lupe nehmen. Wissen, was nötig ist, um die Sichtbarkeit wirklich
                  zu steigern.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-copper-deep">
                Details ansehen →
              </span>
            </Link>
          </div>
        </Container>
      </Section>

      <Section className="bg-sand/50">
        <Container>
          <SectionHeading
            eyebrow="Betreuung 6 bis 12 Monate"
            eyebrowVariant="tag"
            title="Zukunftsfähig aufstellen"
          />
          <div className="mt-8">
            <Link
              href="/online-marketing/strategie"
              className="group block border-b border-line py-6 transition hover:border-copper"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl text-forest transition group-hover:text-copper-deep">
                  Nutzerorientiertes Online Marketing
                </h3>
                <span className="text-copper transition group-hover:translate-x-1">→</span>
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
                Wie planen wir unser Online Marketing? Welche Kanäle funktionieren
                wirklich? Was brauchen wir, um langfristig erfolgreich zu sein?
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "Customer Journey",
                  "Potenziale",
                  "Kanäle",
                  "Roadmap",
                  "Begleitung",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-forest/8 px-2.5 py-1 text-xs font-medium text-forest"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
            <LinkTile
              href="/online-marketing/seo-geo-content"
              title="SEO/GEO & Content"
              description="Sichtbarkeit in der klassischen Suche und KI-Suche"
            />
            <LinkTile
              href="/online-marketing/relaunch"
              title="Website-Relaunch Beratung"
              description="Schmerzfrei zur neuen Website."
            />
          </div>

          <div className="mt-14 rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <h3 className="font-display text-2xl text-forest">
              Warum 6 bis 12 Monate?
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft sm:text-base">
              Eine strategische Basis entsteht nicht über Nacht, und neue Ads
              allein reichen dafür nicht. Wir setzen früher an: bei euren Daten,
              euren Zielgruppen und euren Abläufen.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {cycleSteps.map((step, idx) => (
                <div key={step.title} className="border-t border-line pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-copper-deep">
                    0{idx + 1} · {step.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* Abgehobenes Modul: OM Workshops */}
            <div className="card-lift relative overflow-hidden rounded-2xl border border-line bg-paper p-6 sm:p-8 hover:border-copper">
              <span className="inline-block rounded-md bg-copper/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-copper-deep">
                Workshop Modul
              </span>
              <h3 className="mt-4 font-display text-2xl text-forest">
                OM Workshops
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                Skills fürs Team: Strategie, SEO/GEO, Content und UX – praxisnah
                und genau nach eurem Bedarf.
              </p>
              <div className="mt-6">
                <Button href="/workshops" variant="outline" size="sm">
                  Workshop zusammenstellen →
                </Button>
              </div>
            </div>

            {/* Eigenes Element: GEO Newsletter */}
            <div className="card-lift relative overflow-hidden rounded-2xl border border-line bg-paper p-6 sm:p-8 hover:border-copper">
              <span className="inline-block rounded-md bg-forest/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest">
                Kostenloser Kurs
              </span>
              <h3 className="mt-4 font-display text-2xl text-forest">
                Nerd-Wissen frei Haus: Unser GEO-Newsletter
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                So bereitet ihr euch auf die neuen Entwicklungen in der KI-Suche
                vor: mit dem 6-Wochen-Kurs direkt in euer Postfach.
              </p>
              <div className="mt-6">
                <Button href="/newsletter/geo" size="sm">
                  Kostenlos anmelden →
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Lasst uns den Blindflug beenden"
        lead="Kostenloses Erstgespräch – wir schauen uns eure Situation an und sagen klar, was als Nächstes Sinn ergibt."
        signoff={"Ich freu mich!\nTorben"}
      >
        <ContactTriggerButton preset="torben" size="lg">
          Online Marketing mit Torben planen →
        </ContactTriggerButton>
      </CtaBand>
    </>
  );
}
