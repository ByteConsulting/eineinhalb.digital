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
  title: "Online Marketing Audit",
  description:
    "Kostenpflichtiger Einstieg: Audit eures Online Marketings – Status Quo, Potenziale, Roadmap-Basis.",
};

const auditSteps = [
  {
    step: "1",
    title: "Kick-off & Setup",
    body: "Gemeinsamer Austausch zu euren Zielen und internen Ressourcen. Ihr gebt uns die nötigen Systemzugänge (Analytics, Ads, Socials, etc.) und wir legen direkt los.",
  },
  {
    step: "2",
    title: "Die Analyse",
    body: "Wir ziehen uns zurück und durchleuchten euer komplettes digitales Setup. Ehrlich und datenbasiert.",
  },
  {
    step: "3",
    title: "Ergebnis & Übergabe",
    body: "Wir präsentieren die harte Faktenlage in einem gemeinsamen Termin, übergeben euch alle Dokumente (vom Tech-Backlog für die IT bis zum Management Summary) und zeigen die konkreten nächsten Hebel auf.",
  },
];

const auditCheckpoints: CheckpointItem[] = [
  {
    title: "Website & Content",
    focus:
      "Wir prüfen Struktur, Navigation, Botschaften, Seitenhierarchie und ob Inhalte wirklich auf eure Zielgruppe einzahlen.",
    result:
      "Konkrete Bewertung der Hauptseiten inkl. direkter Optimierungspotenziale für mehr Relevanz.",
  },
  {
    title: "Customer Journey & Touchpoints",
    focus:
      "Wir untersuchen Einstiegspunkte, Übergänge zwischen Kanälen und typische Absprungstellen bis zur Anfrage oder zum Kauf.",
    result:
      "Übersicht aller Reibungspunkte entlang der Entscheidungsreise eurer Kundschaft.",
  },
  {
    title: "Organische Sichtbarkeit (SEO/GEO) & Rankings",
    focus:
      "Wir analysieren Suchsichtbarkeit, Ranking-Verteilung, Indexierung sowie Präsenz in KI-Antwortsystemen.",
    result:
      "Klare Einordnung, wo organische Nachfrage heute verschenkt wird und welche Themen Potenzial haben.",
  },
  {
    title: "Paid Media (Google Ads, Social Ads)",
    focus:
      "Wir prüfen Kampagnenstruktur, Ausrichtung, Anzeigenrelevanz, Zielseiten und das Verhältnis von Budget zu Ergebnis.",
    result:
      "Konkrete Einschätzung, wo Budget verbrannt wird und welche Kampagnen wirklich tragen.",
  },
  {
    title: "Social Media & Google-Unternehmensprofil",
    focus:
      "Wir bewerten Kanalrolle, Aktivität, Profilqualität, lokale Sichtbarkeit und ob die Kanäle zum Geschäftsziel passen.",
    result:
      "Klare Empfehlung, welche Kanäle ihr ausbauen, umstellen oder weglassen solltet.",
  },
  {
    title: "Newsletter-Setup",
    focus:
      "Wir checken Opt-in-Strecken, Listenlogik, Automations-Potenziale und die Einbindung in eure Gesamtstrategie.",
    result:
      "Praxisnahe Hinweise, wie E-Mail-Marketing vom Newsletter-Versand zum verlässlichen Kanal wird.",
  },
  {
    title: "Bewertungsportale",
    focus:
      "Wir prüfen eure Sichtbarkeit und Wahrnehmung auf relevanten Bewertungsplattformen sowie den Umgang mit Feedback.",
    result:
      "Einordnung der Vertrauenssignale und konkrete Maßnahmen für ein besseres Reputations-Setup.",
  },
  {
    title: "Wettbewerber-Benchmark",
    focus:
      "Wir vergleichen eure Positionierung, Sichtbarkeit und Kanalpräsenz mit euren wichtigsten Mitbewerbern.",
    result:
      "Transparenz darüber, wo Wettbewerber voraus sind und welche Lücken ihr besetzen könnt.",
  },
  {
    title: "Technik & Tracking-Check",
    focus:
      "Wir kontrollieren Analytics, Tag Manager, Consent-Setup, Conversion-Tracking, Ladezeiten und technische Basis.",
    result:
      "Priorisierter Tech-Backlog, damit Entscheidungen künftig auf verlässlichen Daten basieren.",
  },
];

const auditDocuments: DocumentItem[] = [
  {
    title: "Das Status-Quo Dossier",
    subtitle: "Die ungeschönte Analyse aller Kanäle",
    format: "PDF-Präsentation",
    benefit:
      "Vollständige Auswertung eures aktuellen Online Marketings über Website, SEO/GEO, Paid Media, Social, Newsletter und Tracking – klar strukturiert und ohne Agentur-Floskeln.",
  },
  {
    title: "Die Potenzial Übersicht",
    subtitle: "Die Auflistung der möglichen Kanäle",
    format: "Strategie-Matrix",
    benefit:
      "Realistische Bewertung, welche Kanäle und Maßnahmen für euer Geschäftsmodell den größten Hebel bieten und welche Ressourcen dafür nötig sind.",
  },
  {
    title: "Der Tech-Backlog",
    subtitle: "Die konkrete Fehlerliste für die IT/Entwickler",
    format: "Priorisierte Checkliste",
    benefit:
      "Direkt umsetzbare Aufgabenliste zu Tracking, Ladezeiten, Indexierung und Technik – so formuliert, dass Entwickler sofort loslegen können.",
  },
  {
    title: "Das Management Summary",
    subtitle: "Der One-Pager für die Chefetage",
    format: "One-Pager PDF",
    benefit:
      "Kompakte Zusammenfassung der wichtigsten Erkenntnisse, Prioritäten und nächsten Schritte für Geschäftsführung und Stakeholder.",
  },
];

export default function OmAuditPage() {
  return (
    <>
      <Section className="pt-10 sm:pt-14">
        <Container>
          <h1 className="max-w-4xl font-display text-4xl leading-tight text-forest sm:text-5xl">
            Online Marketing Audit
          </h1>
          <p className="mt-6 max-w-3xl text-lg font-bold text-forest">
            Wo steht ihr wirklich?
          </p>
          <p className="mt-2 max-w-3xl text-lg leading-relaxed text-ink-soft">
            Bevor wir Strategien bauen, brauchen wir Fakten. Wir definieren euren
            Ist-Zustand und liefern einen kompakten Überblick: Wo steht ihr aktuell,
            welche Optionen bieten die höchsten Chancen und welche Ressourcen sind nötig.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ContactTriggerButton preset="audit" size="lg">
              Audit buchen →
            </ContactTriggerButton>
            <Button href="/online-marketing/strategie" variant="outline" size="lg">
              Nutzerorientiertes Online Marketing
            </Button>
          </div>

          <div className="mt-10 rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Aufn Punkt:
            </p>
            <p className="mt-2 text-base leading-relaxed text-forest sm:text-lg">
              Stopp die Budgetverschwendung. Wir zeigen dir, was wirklich funktioniert,
              Du bekommst die volle Kontrolle über dein Budget, klare Prioritäten für dein
              Team und harte Fakten, die auch die kritischsten Stimmen überzeugen.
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
            lead="Klickt auf einen Prüfpunkt, um zu sehen, welche Daten und Schwachstellen wir konkret untersuchen."
          />
          <CheckpointsExplorer items={auditCheckpoints} itemLabel="Prüfpunkt" />

          <div className="mt-16">
            <SectionHeading
              eyebrow="Ergebnisse"
              eyebrowVariant="tag"
              title="Was ihr im Detail bekommt"
            />
            <DocumentsExplorer items={auditDocuments} />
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
            {auditSteps.map((item) => (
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
          <PriceCard {...pricing.audit} featured href="/kontakt" />
        </Container>
      </Section>

      <CtaBand
        title="Vor dem Audit kurz sprechen?"
        lead="Wir klären in 30 Minuten, wie eine Zusammenarbeit aussehen kann."
        signoff={"Ich freu mich!\nTorben"}
      >
        <ContactTriggerButton preset="audit" size="lg">
          Audit mit Torben starten →
        </ContactTriggerButton>
      </CtaBand>
    </>
  );
}
