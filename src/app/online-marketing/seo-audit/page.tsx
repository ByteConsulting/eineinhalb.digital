import {
  CheckpointsExplorer,
  DocumentsExplorer,
  type CheckpointItem,
  type DocumentItem,
} from "@/components/audit-explorer";
import { ContactTriggerButton } from "@/components/contact-modal";
import {
  Container,
  CtaBand,
  PriceCard,
  Section,
  SectionHeading,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import { pricing } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO/GEO & Content Audit",
  description:
    "Fokus-Audit auf organische Sichtbarkeit, Content und technische Website-Gesundheit.",
};

const processSteps = [
  {
    step: "1",
    title: "Kick-off & Setup",
    body: "Ziele definieren, Systemzugänge (Search Console, Analytics) übergeben – und wir starten die Bestandsaufnahme.",
  },
  {
    step: "2",
    title: "Die Analyse",
    body: "Der Deep Dive. Wir analysieren Rankings, durchleuchten den Code nach SEO-Fehlern und messen euren Content am aktuellen Markt und der KI-Suche auf Relevanz.",
  },
  {
    step: "3",
    title: "Ergebnis & Übergabe",
    body: "Die Karten auf den Tisch. Wir übergeben die fertigen Dokumente (inklusive Tech-Backlog und C-Level-Report) und zeigen dir im gemeinsamen Call die exakten Hebel für mehr Sichtbarkeit.",
  },
];

const seoCheckpoints: CheckpointItem[] = [
  {
    title: "Nutzerzahlen & Traffic-Quellen",
    focus:
      "Wir analysieren, wie viele Besucher über organische Suche, KI-Systeme und weitere Quellen kommen und wie sie sich verhalten.",
    result:
      "Belastbare Ausgangsbasis statt Bauchgefühl darüber, was heute wirklich Traffic und Leads bringt.",
  },
  {
    title: "Rankings & Landingpages",
    focus:
      "Wir prüfen bestehende Keyword-Rankings, Kannibalisierung, Einstiegsseiten und verdeckte Potenziale auf Seite 2.",
    result:
      "Klare Übersicht, welche Seiten stärken, bündeln oder neu aufgesetzt werden sollten.",
  },
  {
    title: "Content-Qualität & Suchintention",
    focus:
      "Wir gleichen eure Inhalte mit der tatsächlichen Suchintention und den Fragen eurer Zielgruppe ab.",
    result:
      "Konkrete Hinweise, wo Tiefe, Struktur oder Nutzerfokus für bessere Conversions fehlen.",
  },
  {
    title: "Indexierung & SEO-Technik",
    focus:
      "Wir prüfen Crawling, Indexierung, Statuscodes, Canonicals, Core Web Vitals und saubere Seitenarchitektur.",
    result:
      "Priorisierte technische Fehlerliste für schnelle Sichtbarkeits- und Performance-Gewinne.",
  },
  {
    title: "UX-Überblick",
    focus:
      "Wir bewerten Lesbarkeit, interne Verlinkung, mobile Nutzbarkeit und Führung zu relevanten Handlungszielen.",
    result:
      "Praxisnahe UX-Empfehlungen, damit organischer Traffic nicht wirkungslos verpufft.",
  },
  {
    title: "Wettbewerber-Benchmark",
    focus:
      "Wir untersuchen, welche Themen, Formate und Strukturen bei euren stärksten organischen Wettbewerbern funktionieren.",
    result:
      "Klare Positionierungschancen und Lücken, die ihr gezielt besetzen könnt.",
  },
  {
    title: "GEO- & KI-Readiness",
    focus:
      "Wir testen, wie eure Marke und Inhalte in KI-Suchsystemen wie ChatGPT, Perplexity und AI Overviews zitiert werden.",
    result:
      "Konkreter Readiness-Check mit Maßnahmen für maximale Zitierfähigkeit in der KI-Suche.",
  },
];

const seoDocuments: DocumentItem[] = [
  {
    title: "Das SEO & GEO Strategie-Dossier",
    subtitle: "PDF-Präsentation",
    format: "PDF-Präsentation",
    benefit:
      "Alle Erkenntnisse zu Sichtbarkeit, Content, UX, Wettbewerb und KI-Suche verständlich aufbereitet und direkt priorisiert.",
  },
  {
    title: "Der Rankingstatus & Potenzial-Analyse",
    subtitle: "Excel/Google Sheets",
    format: "Excel / Google Sheets",
    benefit:
      "Strukturierte Datentabelle zu aktuellen Rankings, Suchvolumina, Chancen-Keywords und Landingpage-Zuordnung.",
  },
  {
    title: "Das Tech-SEO Fehlerprotokoll",
    subtitle: "Excel/Google Sheets",
    format: "Excel / Google Sheets",
    benefit:
      "Klare Fehler- und Aufgabenliste für Entwickler und Redaktion nach Dringlichkeit sortiert.",
  },
  {
    title: "Das Management Summary",
    subtitle: "One-Pager als PDF",
    format: "One-Pager PDF",
    benefit:
      "Die wichtigsten Hebel, benötigten Ressourcen und nächsten Schritte auf einer Seite für die Entscheidungsfindung.",
  },
];

export default function SeoAuditPage() {
  return (
    <>
      <Section className="pt-10 sm:pt-14">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-copper">
            Einstieg · SEO Audit
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-forest sm:text-5xl">
            Ist dein SEO bereit für die neue Suche?
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
            Rankings, Content, Technik: Wir zeigen deinen wahren SEO-Status. Einmalig
            analysiert klären wir, ob deine Website zukunftssicher für die KI-Suche
            (GEO) aufgestellt ist – und liefern Impulse und Ideen für den Ausbau
            eurer organischen Sichtbarkeit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ContactTriggerButton preset="seoaudit" size="lg">
              SEO/GEO Klarheit schaffen! →
            </ContactTriggerButton>
            <Button href="/online-marketing/seo-geo-content" variant="outline" size="lg">
              Mehr zu SEO/GEO
            </Button>
          </div>

          <div className="mt-10 rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Aufn Punkt:
            </p>
            <p className="mt-2 text-base leading-relaxed text-forest sm:text-lg">
              Du willst nicht noch ein SEO-Paket ohne Ergebnisse? Wir sagen dir, was nötig ist!
            </p>
          </div>
        </Container>
      </Section>

      <Section className="bg-sand/60">
        <Container>
          <SectionHeading
            eyebrow="Prüfumfang"
            eyebrowVariant="tag"
            title="Was wir prüfen:"
            lead="Klickt auf einen Prüfpunkt, um zu sehen, was wir konkret analysieren."
          />
          <CheckpointsExplorer items={seoCheckpoints} itemLabel="Prüfpunkt" />

          <div className="mt-16">
            <SectionHeading
              eyebrow="Ergebnisse"
              eyebrowVariant="tag"
              title="Was ihr bekommt:"
            />
            <DocumentsExplorer items={seoDocuments} />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Die Zusammenarbeit"
            title="Wie es abläuft:"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-line bg-paper p-6"
              >
                <span className="font-display text-3xl text-copper">
                  {item.step}.
                </span>
                <h3 className="mt-3 font-display text-2xl text-forest">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-sand/40">
        <Container className="max-w-xl">
          <PriceCard {...pricing.seoAudit} featured href="/kontakt" />
        </Container>
      </Section>

      <CtaBand
        title="Wenn es noch Fragen gibt, meldet euch einfach."
        lead="Wir klären in 30 Minuten, wie eine Zusammenarbeit aussehen kann."
        signoff={"Ich freu mich!\nTorben"}
      >
        <ContactTriggerButton preset="seoaudit" size="lg">
          SEO/GEO Audit mit Torben starten →
        </ContactTriggerButton>
      </CtaBand>
    </>
  );
}
