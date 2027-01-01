import { ContactTriggerButton } from "@/components/contact-modal";
import {
  Container,
  CtaBand,
  ScribbleQuoteBox,
  Section,
  SectionHeading,
} from "@/components/sections";
import { SeoDetailsTabs, SeoPhases } from "@/components/seo-phases";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO, GEO & Content",
  description:
    "Organische Sichtbarkeit als Prozess: SEO/GEO-Strategie, Content-Briefings und Sparring für Marketingteams.",
};

const reasons = [
  {
    title: "Nachfrage verstehen",
    body: "SEO ist mehr als Keywords – wir analysieren Nachfrage und Suchverhalten.",
  },
  {
    title: "Echter Expertenstatus",
    body: "Hochwertiger Content schafft Abgrenzung, Vertrauen und bildet die Marke – Basis für GEO.",
  },
  {
    title: "Überzeuge mit Mehrwert",
    body: "Mit Sichtbarkeit der eigenen Inhalte reduzierst du die Abhängigkeit von bezahltem Traffic.",
  },
  {
    title: "Nachhaltig & effizient",
    body: "Langfristig günstiger als Paid-Dauerfeuer in Push-Kanälen.",
  },
];

export default function SeoGeoContentPage() {
  return (
    <>
      <Section className="pb-8 pt-8 sm:pb-12 sm:pt-12">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-copper">
            SEO / GEO / Content
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-forest sm:text-5xl">
            Sichtbarkeit ist kein Zufall. Sie ist ein kontinuierlicher Prozess.
            Und nur dann ein echter Lead-Kanal.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
            Fang an, die Website auf deine Kunden auszurichten – mit strategischer
            Grundlage und Fachwissen für SEO und GEO.
          </p>
          <div className="mt-8">
            <ContactTriggerButton preset="seo" size="lg">
              SEO richtig angehen! →
            </ContactTriggerButton>
          </div>

          <div className="mt-10 space-y-6">
            <div className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep">
                Was wir tun:
              </p>
              <ul className="mt-4 grid gap-3 text-sm text-ink-soft sm:grid-cols-2 sm:text-base">
                <li className="flex gap-2">
                  <span className="text-copper-deep">▸</span>
                  <span>wir zeigen dir, wie du aktuell im Bereich SEO aufgestellt bist</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-copper-deep">▸</span>
                  <span>wir zeigen dir, was du machen musst, um besser gefunden zu werden</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-copper-deep">▸</span>
                  <span>wir erstellen dir eine umfassende SEO-Strategie und Content-Planung</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-copper-deep">▸</span>
                  <span>wir begleiten dich, so lange du willst</span>
                </li>
              </ul>
              <p className="mt-4 text-xs text-ink-soft">
                ...damit SEO nicht schon wieder verpufft.
              </p>
            </div>

            <ScribbleQuoteBox
              quote="Hör auf mit SEO Kosmetik!"
              author="Metadaten, Keyword-Dichte und robots.txt machen dich nicht sichtbar"
            >
              Lass uns SEO ordentlich machen.
            </ScribbleQuoteBox>
          </div>
        </Container>
      </Section>

      <Section className="bg-sand/60">
        <Container>
          <SectionHeading
            eyebrow="Warum unbedingt jetzt SEO?"
            title="Sichtbarkeit aufbauen und Unabhängigkeit stärken"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {reasons.map((item) => (
              <div key={item.title} className="border-t border-line pt-5">
                <h3 className="font-display text-2xl text-forest">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-soft sm:text-base">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Timing und was ihr bekommt"
            eyebrowVariant="tag"
            title="Ablauf der Zusammenarbeit"
          />
          <SeoPhases />

          <div className="mt-16">
            <SectionHeading
              eyebrow="Was ihr im Detail bekommt"
              eyebrowVariant="tag"
              title="Vom Audit bis zur Aktivierung"
            />
            <SeoDetailsTabs />
          </div>
        </Container>
      </Section>

      <Section id="preise" className="bg-sand/40">
        <Container>
          <SectionHeading
            eyebrow="Investition"
            eyebrowVariant="tag"
            title="SEO/GEO & Content"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-forest bg-forest p-6 text-white sm:p-8">
              <p className="text-sm leading-relaxed text-white/85">
                Strategie und Begleitung für eure Sichtbarkeit in der klassischen
                Suche und in der KI-Suche.
              </p>
              <p className="mt-6">
                <span className="font-display text-4xl tracking-tight">
                  1.599 €
                </span>
                <span className="ml-2 text-sm text-white/75">
                  pro Monat, zzgl. MwSt.
                </span>
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-white/85">
                {[
                  "Audit: euer aktueller Stand",
                  "Strategie: Keyword- und URL-Plan, Website-Struktur",
                  "KI-Suche: KI-Readiness und Prompt-Check",
                  "Roadmap: priorisierte Maßnahmen",
                  "Aktivierung: Content, Technik, Monitoring und Sparring",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-amber-soft" aria-hidden="true">
                      ▸
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ContactTriggerButton
                  preset="seo"
                  className="bg-amber text-forest-deep hover:bg-amber-soft"
                  size="lg"
                >
                  SEO richtig angehen! →
                </ContactTriggerButton>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep">
                  Laufzeit
                </p>
                <h3 className="mt-2 font-display text-2xl text-forest">
                  Mindestens 6 Monate
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                  Die Mindestlaufzeit beträgt 6 Monate einschließlich der
                  strategischen Vorarbeit. Für echte Wirkung empfehlen wir 12
                  Monate.
                </p>
              </div>
              <div className="mt-6">
                <Button href="#fahrplan" variant="outline" size="sm">
                  Zum Fahrplan ↑
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-sand/60">
        <Container>
          <SectionHeading
            eyebrow="Alternativen"
            title="Lieber einen Schritt nach dem anderen?"
            lead="Nicht jedes Unternehmen ist sofort bereit für eine 3-monatige Strategie-Begleitung. Wenn du erst einmal den Ist-Zustand validieren oder ein ganz spezifisches Thema knacken willst, haben wir zwei Abkürzungen für dich:"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <h3 className="font-display text-2xl text-forest">
                Das Fundament: Unser Audit zum Festpreis
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                Es ist nie nur die Social Media Kampagne, der SEO-Content oder die
                UX-Optimierung. Es ist immer das sinnvolle Zusammenspiel aller Disziplinen.
                Wir schauen uns alle Disziplinen aus der Vogelperspektive an. Du kannst
                damit komplett intern weiterarbeiten oder wir nutzen es als Basis für
                eine tiefergehende Zusammenarbeit.
              </p>
              <Button href="/online-marketing/seo-audit" variant="outline" className="mt-6">
                Zum SEO Audit
              </Button>
            </div>

            <div className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <h3 className="font-display text-2xl text-forest">
                Das Know-how: Workshops auf euch zugeschnitten
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                Dein Team braucht einen gezielten Deep Dive? Wir konzipieren ein
                Seminar exakt nach eurem Bedarf. Wir erarbeiten und behandeln gemeinsam
                die strategischen Konzepte und Leitplanken.
              </p>
              <Button href="/workshops" variant="outline" className="mt-6">
                Zu den Workshops
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Lasst uns SEO ein letztes Mal richtig angehen!"
        signoff={"Ich freue mich, von euch zu hören!\nTorben"}
      >
        <ContactTriggerButton preset="seo" size="lg">
          SEO mit Torben starten →
        </ContactTriggerButton>
      </CtaBand>
    </>
  );
}
