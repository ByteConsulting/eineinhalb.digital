"use client";

import { SectionHeading } from "@/components/sections";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface DetailItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
  deliverable: string;
}

const detailItems: DetailItem[] = [
  {
    id: "audit",
    title: "Status Quo / Audit (Website, Social, Technik, Tracking)",
    summary:
      "Ungeschönte Bestandsaufnahme eurer aktuellen Sichtbarkeit, Datenqualität und Conversion-Strecken.",
    details: [
      "Analyse von Tracking, Google Analytics / Search Console und Conversion-Messung.",
      "Prüfung der Website-Struktur, Ladezeiten, User Experience und mobilen Nutzbarkeit.",
      "Einordnung bestehender Social-Media- und Ads-Aktivitäten auf echten Business-Impact.",
    ],
    deliverable: "Kompakter Audit-Report mit klaren Stärken, Engpässen und Quick Wins.",
  },
  {
    id: "potenziale",
    title: "Potenziale: Kanäle, Keywords, Wettbewerb, Nachfrage",
    summary:
      "Wo liegt echte Nachfrage – und welche Kanäle werden aktuell verschenkt oder überbezahlt?",
    details: [
      "Suchvolumen- und Nachfrageanalyse über Google sowie KI-Suchsysteme (GEO/AEO).",
      "Wettbewerbsvergleich: Was machen die stärksten Mitbewerber besser und wo sind Lücken?",
      "Realistische Einschätzung von Aufwand vs. erwartetem Ertrag je Kanal.",
    ],
    deliverable: "Priorisierte Potenzial-Matrix nach Hebel und Umsetzbarkeit.",
  },
  {
    id: "journey",
    title: "Customer Journey & Kanal-Empfehlungen",
    summary:
      "Welche Touchpoints braucht eure Zielgruppe wirklich, bevor eine Anfrage oder ein Kauf entsteht?",
    details: [
      "Abbildung der Entscheidungswege von der ersten Problemwahrnehmung bis zum Abschluss.",
      "Klare Rollenverteilung der Kanäle (Sichtbarkeit, Vertrauen, Conversion) statt Gießkanne.",
      "Bewusste Streichliste: Was ihr ab sofort getrost weglassen könnt.",
    ],
    deliverable: "Übersichtliches Kanal-Setup passend zu Teamgröße und Budget.",
  },
  {
    id: "funnel",
    title: "Funnel und Marketing-Trigger Analyse",
    summary:
      "Warum springen Besucher ab – und welche Auslöser führen zuverlässig zu qualifizierten Leads?",
    details: [
      "Bewertung von Einstiegsseiten, Lead-Magneten, Formularen und Follow-up-Strecken.",
      "Identifikation psychologischer und inhaltlicher Hürden im Entscheidungsprozess.",
      "Konkrete Optimierungen für höhere Conversion Rates bei gleichem Traffic.",
    ],
    deliverable: "Optimierter Funnel-Blueprint inkl. konkreter Seiten- und CTA-Empfehlungen.",
  },
  {
    id: "roadmap",
    title: "Roadmap mit konkreten Handlungen & Ressourcen",
    summary:
      "Kein 80-Seiten-Konzept für die Schublade, sondern ein umsetzbarer 12-Monate-Fahrplan.",
    details: [
      "Quartalsweise und monatliche Priorisierung aller Maßnahmen.",
      "Klare Aufschlüsselung nach benötigtem Budget, internen Kapazitäten und externem Support.",
      "Messbare Meilensteine und KPIs, an denen ihr Fortschritt sofort ablest.",
    ],
    deliverable: "Interaktive 12-Monate-Roadmap mit Zuständigkeiten und Aufwandsschätzung.",
  },
  {
    id: "sparring",
    title: "Sparring & Beratung über die gesamte Laufzeit",
    summary:
      "Wir lassen euch mit der Strategie nicht allein, sondern begleiten die Umsetzung auf Augenhöhe.",
    details: [
      "Regelmäßige Check-ins zur Einordnung neuer Zahlen, Tests und Kampagnen-Ergebnisse.",
      "Qualitätssicherung bei Agentur-Briefings, Dienstleister-Steuerung und internen Projekten.",
      "Direkter Draht bei spontanen Fragen, Tool-Entscheidungen oder Kurskorrekturen.",
    ],
    deliverable: "Laufendes Sparring ohne Agentur-Upselling und ohne Bullshit.",
  },
];

export function StrategieDetails() {
  const [selectedId, setSelectedId] = useState<string>(detailItems[0].id);
  const active = detailItems.find((item) => item.id === selectedId) ?? detailItems[0];

  return (
    <div>
      <SectionHeading
        eyebrow="Was du im Detail bekommst"
        eyebrowVariant="tag"
        title="Vom Audit bis zur Begleitung"
        lead="Klicke auf einen Punkt, um die Details und konkreten Ergebnisse zu sehen."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-2.5 lg:col-span-6" role="tablist" aria-label="Leistungsbausteine">
          {detailItems.map((item, idx) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 border px-5 py-4 text-left transition-all",
                  isSelected
                    ? "border-forest bg-forest text-white shadow-sm"
                    : "border-line bg-cream text-forest hover:border-copper/60 hover:bg-sand/50",
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "inline-flex h-6 w-6 shrink-0 items-center justify-center text-xs font-bold",
                      isSelected
                        ? "bg-amber text-forest-deep"
                        : "bg-forest/10 text-forest",
                    )}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-sm font-semibold sm:text-base">
                    {item.title}
                  </span>
                </div>
                <span
                  className={cn(
                    "shrink-0 text-sm transition-transform",
                    isSelected ? "translate-x-0.5 text-amber-soft" : "text-copper-deep",
                  )}
                  aria-hidden="true"
                >
                  →
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="border border-line bg-paper p-6 sm:p-8 lg:col-span-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep">
            Detailansicht
          </p>
          <h3 className="mt-2 font-display text-2xl text-forest">
            {active.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            {active.summary}
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-ink-soft sm:text-base">
            {active.details.map((detail) => (
              <li key={detail} className="flex gap-2.5">
                <span className="text-copper-deep" aria-hidden="true">
                  ▸
                </span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-line pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
              Ergebnis für euch:
            </p>
            <p className="mt-1 text-sm font-medium text-ink-soft">
              {active.deliverable}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 border border-line bg-white/75 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep">
          Infobox
        </p>
        <h3 className="mt-2 font-display text-2xl text-forest">
          Was müsst ihr vorbereitet haben?
        </h3>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          Nichts. Wir klären Zugänge und Infos im ersten Gespräch. Eure
          Leistungen/Produkte, Ziele und Zielgruppen bilden die Basis.
        </p>
      </div>
    </div>
  );
}
