"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

type PhaseId = "phase1" | "phase2";

const phaseMeta = {
  phase1: {
    startPct: 0,
    widthPct: 8.33,
    timeLabel: "Phase 1 · Monat 1",
    title: "Strategische Vorarbeit (ca. 3–4 Wochen)",
    subtitle: "Wir legen die Basis für eine bessere Sichtbarkeit",
    tags: "(Audit, Zielgruppe, Journey, Nachfrage-Analyse, URL-Plan, Keyword-Mapping, Roadmap)",
  },
  phase2: {
    startPct: 8.33,
    widthPct: 41.67,
    timeLabel: "Phase 2 · ab Monat 2, mindestens 5 Monate",
    title: "SEO-Aktivierung & Monitoring",
    subtitle: "Gemeinsam starten wir die Umsetzung unserer Roadmap.",
    tags: "(Content-Entwicklung, Content Management, Monitoring, Digital PR, Beratung und Sparring)",
  },
};

export function SeoPhases() {
  const [activePhase, setActivePhase] = useState<PhaseId>("phase1");
  const active = phaseMeta[activePhase];

  return (
    <div id="fahrplan" className="mt-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-soft">
          Klicke auf eine Phase, um die Visualisierung und Details zu sehen.
        </p>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded bg-forest/10 px-3 py-1 font-semibold text-forest">
            Mindestens 6 Monate
          </span>
          <span className="rounded bg-amber px-3 py-1 font-semibold text-forest-deep">
            12 Monate empfohlen
          </span>
        </div>
      </div>

      {/* 12-Month Bar */}
      <div className="mb-6 hidden md:block">
        <div className="grid grid-cols-12 gap-1 text-center text-[11px] font-medium text-ink-soft">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="pb-1.5">
              Monat {i + 1}
            </div>
          ))}
        </div>
        <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-forest/10">
          <div
            className="absolute top-0 h-full rounded-full bg-copper transition-all duration-300"
            style={{
              left: `${active.startPct}%`,
              width: `${active.widthPct}%`,
            }}
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <button
          type="button"
          onClick={() => setActivePhase("phase1")}
          aria-expanded={activePhase === "phase1"}
          className={cn(
            "card-lift cursor-pointer rounded-2xl border p-6 text-left transition sm:p-8",
            activePhase === "phase1"
              ? "border-forest bg-forest text-white shadow-md"
              : "border-line bg-paper hover:border-copper/60",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <p
              className={cn(
                "text-xs font-semibold uppercase tracking-[0.18em]",
                activePhase === "phase1" ? "text-amber-soft" : "text-copper-deep",
              )}
            >
              {phaseMeta.phase1.timeLabel}
            </p>
            <span
              className={cn(
                "text-xs font-medium",
                activePhase === "phase1" ? "text-white/85" : "text-ink-soft",
              )}
            >
              {activePhase === "phase1" ? "Aktiv ✓" : "Ablauf ansehen ↓"}
            </span>
          </div>
          <h3
            className={cn(
              "mt-2 font-display text-2xl",
              activePhase === "phase1" ? "text-white" : "text-forest",
            )}
          >
            {phaseMeta.phase1.title}
          </h3>
          <p
            className={cn(
              "mt-3 text-base font-medium",
              activePhase === "phase1" ? "text-white/95" : "text-forest",
            )}
          >
            {phaseMeta.phase1.subtitle}
          </p>
          <p
            className={cn(
              "mt-3 text-sm leading-relaxed",
              activePhase === "phase1" ? "text-white/80" : "text-ink-soft",
            )}
          >
            {phaseMeta.phase1.tags}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setActivePhase("phase2")}
          aria-expanded={activePhase === "phase2"}
          className={cn(
            "card-lift cursor-pointer rounded-2xl border p-6 text-left transition sm:p-8",
            activePhase === "phase2"
              ? "border-forest bg-forest text-white shadow-md"
              : "border-line bg-paper hover:border-copper/60",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <p
              className={cn(
                "text-xs font-semibold uppercase tracking-[0.18em]",
                activePhase === "phase2" ? "text-amber-soft" : "text-copper-deep",
              )}
            >
              {phaseMeta.phase2.timeLabel}
            </p>
            <span
              className={cn(
                "text-xs font-medium",
                activePhase === "phase2" ? "text-white/85" : "text-ink-soft",
              )}
            >
              {activePhase === "phase2" ? "Aktiv ✓" : "Ablauf ansehen ↓"}
            </span>
          </div>
          <h3
            className={cn(
              "mt-2 font-display text-2xl",
              activePhase === "phase2" ? "text-white" : "text-forest",
            )}
          >
            {phaseMeta.phase2.title}
          </h3>
          <p
            className={cn(
              "mt-3 text-base font-medium",
              activePhase === "phase2" ? "text-white/95" : "text-forest",
            )}
          >
            {phaseMeta.phase2.subtitle}
          </p>
          <p
            className={cn(
              "mt-3 text-sm leading-relaxed",
              activePhase === "phase2" ? "text-white/80" : "text-ink-soft",
            )}
          >
            {phaseMeta.phase2.tags}
          </p>
        </button>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-paper p-6 sm:p-8">
        {activePhase === "phase1" ? (
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper-deep">
              Visualisierung Phase 1 · Strategische Vorarbeit
            </p>
            <svg
              viewBox="0 0 860 210"
              className="mt-4 w-full"
              role="img"
              aria-label="Ablauf Phase 1: Ist-Analyse, Nachfrage & Journey, URL- & Keyword-Architektur, Konkrete Roadmap"
            >
              <rect x="8" y="36" width="188" height="128" rx="12" fill="#f7f9fb" stroke="#d9e3ec" strokeWidth="1.5" />
              <text x="26" y="66" fill="#24748f" fontSize="11" fontWeight="700">SCHRITT 1</text>
              <text x="26" y="92" fill="#003764" fontSize="16" fontWeight="700">Ist-Analyse</text>
              <text x="26" y="116" fill="#3a5268" fontSize="12">Technik, Content,</text>
              <text x="26" y="134" fill="#3a5268" fontSize="12">Sichtbarkeit &amp; Wettbewerb</text>

              <path d="M204 100 C216 94, 224 104, 232 100" stroke="#2e8baa" strokeWidth="2.2" fill="none" strokeLinecap="round" />

              <rect x="236" y="36" width="188" height="128" rx="12" fill="#f7f9fb" stroke="#d9e3ec" strokeWidth="1.5" />
              <text x="254" y="66" fill="#24748f" fontSize="11" fontWeight="700">SCHRITT 2</text>
              <text x="254" y="92" fill="#003764" fontSize="16" fontWeight="700">Nachfrage &amp; Journey</text>
              <text x="254" y="116" fill="#3a5268" fontSize="12">Suchintention, Prompts</text>
              <text x="254" y="134" fill="#3a5268" fontSize="12">&amp; Fragen der Zielgruppe</text>

              <path d="M432 100 C444 94, 452 104, 460 100" stroke="#2e8baa" strokeWidth="2.2" fill="none" strokeLinecap="round" />

              <rect x="464" y="36" width="188" height="128" rx="12" fill="#f7f9fb" stroke="#d9e3ec" strokeWidth="1.5" />
              <text x="482" y="66" fill="#24748f" fontSize="11" fontWeight="700">SCHRITT 3</text>
              <text x="482" y="92" fill="#003764" fontSize="16" fontWeight="700">Architektur &amp; Plan</text>
              <text x="482" y="116" fill="#3a5268" fontSize="12">URL-Struktur, Cluster</text>
              <text x="482" y="134" fill="#3a5268" fontSize="12">&amp; Keyword-Mapping</text>

              <path d="M660 100 C672 94, 680 104, 688 100" stroke="#2e8baa" strokeWidth="2.2" fill="none" strokeLinecap="round" />

              <rect x="692" y="36" width="160" height="128" rx="12" fill="#003764" />
              <text x="710" y="66" fill="#f8d49a" fontSize="11" fontWeight="700">SCHRITT 4</text>
              <text x="710" y="92" fill="#ffffff" fontSize="16" fontWeight="700">Roadmap</text>
              <text x="710" y="116" fill="#e2ecf5" fontSize="12">Priorisierte Aufgaben,</text>
              <text x="710" y="134" fill="#e2ecf5" fontSize="12">Briefings &amp; KPIs</text>
            </svg>
          </div>
        ) : (
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper-deep">
              Visualisierung Phase 2 · SEO-Aktivierung &amp; Monitoring
            </p>
            <svg
              viewBox="0 0 860 210"
              className="mt-4 w-full"
              role="img"
              aria-label="Ablauf Phase 2: Content & Briefings, Aktivierung & PR, Monitoring, Sparring"
            >
              <rect x="8" y="36" width="194" height="128" rx="12" fill="#f7f9fb" stroke="#d9e3ec" strokeWidth="1.5" />
              <text x="26" y="66" fill="#24748f" fontSize="11" fontWeight="700">KREISLAUF 1</text>
              <text x="26" y="92" fill="#003764" fontSize="16" fontWeight="700">Content &amp; Briefings</text>
              <text x="26" y="116" fill="#3a5268" fontSize="12">Klare Strukturen für</text>
              <text x="26" y="134" fill="#3a5268" fontSize="12">Google &amp; KI-Antworten</text>

              <path d="M210 100 C222 94, 230 104, 238 100" stroke="#2e8baa" strokeWidth="2.2" fill="none" strokeLinecap="round" />

              <rect x="242" y="36" width="194" height="128" rx="12" fill="#f7f9fb" stroke="#d9e3ec" strokeWidth="1.5" />
              <text x="260" y="66" fill="#24748f" fontSize="11" fontWeight="700">KREISLAUF 2</text>
              <text x="260" y="92" fill="#003764" fontSize="16" fontWeight="700">Aktivierung &amp; PR</text>
              <text x="260" y="116" fill="#3a5268" fontSize="12">Veröffentlichung, interne</text>
              <text x="260" y="134" fill="#3a5268" fontSize="12">Verlinkung &amp; Signale</text>

              <path d="M444 100 C456 94, 464 104, 472 100" stroke="#2e8baa" strokeWidth="2.2" fill="none" strokeLinecap="round" />

              <rect x="476" y="36" width="184" height="128" rx="12" fill="#f7f9fb" stroke="#d9e3ec" strokeWidth="1.5" />
              <text x="494" y="66" fill="#24748f" fontSize="11" fontWeight="700">KREISLAUF 3</text>
              <text x="494" y="92" fill="#003764" fontSize="16" fontWeight="700">Monitoring</text>
              <text x="494" y="116" fill="#3a5268" fontSize="12">Rankings, Zitierungen</text>
              <text x="494" y="134" fill="#3a5268" fontSize="12">&amp; Conversion-Wirkung</text>

              <path d="M668 100 C680 94, 688 104, 696 100" stroke="#2e8baa" strokeWidth="2.2" fill="none" strokeLinecap="round" />

              <rect x="700" y="36" width="152" height="128" rx="12" fill="#003764" />
              <text x="718" y="66" fill="#f8d49a" fontSize="11" fontWeight="700">LAUFEND</text>
              <text x="718" y="92" fill="#ffffff" fontSize="16" fontWeight="700">Sparring</text>
              <text x="718" y="116" fill="#e2ecf5" fontSize="12">Nachschärfen &amp;</text>
              <text x="718" y="134" fill="#e2ecf5" fontSize="12">Team-Begleitung</text>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

const seoDetails = [
  {
    title: "Audit",
    summary:
      "Ihr erfahrt, wie sichtbar ihr heute in der klassischen Suche und in der KI-Suche seid.",
    points: [
      "Wir prüfen Technik und Indexierung eurer Website.",
      "Wir bewerten Rankings, Landingpages und vorhandenen Content.",
      "Wir vergleichen eure Sichtbarkeit mit dem Wettbewerb.",
    ],
    result: "Ihr kennt euren Ist-Zustand und die wichtigsten Baustellen.",
  },
  {
    title: "Strategiephase",
    summary:
      "Wir richten eure Website auf das aus, was eure Zielgruppe wirklich sucht.",
    points: [
      "Wir klären Zielgruppe und Customer Journey.",
      "Wir erstellen den Keyword- und URL-Plan und leiten daraus die Website-Struktur ab.",
      "Wir prüfen die KI-Readiness eurer Website und testen im Prompt-Check, ob KI-Systeme euch nennen.",
    ],
    result: "Ihr wisst, welche Seite welche Nachfrage bedient.",
  },
  {
    title: "Roadmap",
    summary:
      "Aus der Strategie wird ein Plan, mit dem euer Team arbeiten kann.",
    points: [
      "Wir priorisieren alle Aufgaben.",
      "Wir bereiten Briefings für die Inhalte vor.",
      "Wir legen KPIs fest, an denen ihr den Fortschritt messt.",
    ],
    result: "Ihr wisst, was zuerst ansteht und woran ihr Erfolg erkennt.",
  },
  {
    title: "Aktivierung",
    summary:
      "Die Maßnahmen starten, und wir begleiten euer Team dabei.",
    points: [
      "Wir starten mit der Content-Entwicklung auf Basis der Strategie.",
      "Wir gehen die Aufgaben zur Website-Technik an.",
      "Wir betreuen und begleiten euer Team und werten die Ergebnisse im Monitoring aus.",
    ],
    result: "SEO wird zum festen Prozess in eurem Team.",
  },
];

export function SeoDetailsTabs() {
  const [idx, setIdx] = useState(0);
  const current = seoDetails[idx] ?? seoDetails[0];

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2" role="tablist">
        {seoDetails.map((item, i) => {
          const isSelected = i === idx;
          return (
            <button
              key={item.title}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setIdx(i)}
              className={cn(
                "cursor-pointer rounded-t-lg border px-4 py-3 text-sm font-semibold transition",
                isSelected
                  ? "border-forest bg-forest text-white"
                  : "border-line bg-paper text-forest hover:border-copper/60",
              )}
            >
              <span
                className={cn(
                  "mr-2 text-xs",
                  isSelected ? "text-amber-soft" : "text-copper-deep",
                )}
              >
                0{i + 1}
              </span>
              {item.title}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="rounded-b-2xl rounded-tr-2xl border border-line bg-paper p-6 sm:p-8"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep">
          Leistung {idx + 1} von {seoDetails.length}
        </p>
        <h3 className="mt-2 font-display text-2xl text-forest">
          {current.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          {current.summary}
        </p>
        <ul className="mt-5 space-y-2.5 text-sm text-ink-soft sm:text-base">
          {current.points.map((pt) => (
            <li key={pt} className="flex gap-2.5">
              <span className="text-copper-deep" aria-hidden="true">
                ▸
              </span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 border-t border-line pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
            Ergebnis für euch:
          </p>
          <p className="mt-1 text-sm font-medium text-ink-soft">
            {current.result}
          </p>
        </div>
      </div>
    </div>
  );
}
