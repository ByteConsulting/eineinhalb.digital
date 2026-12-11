"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

type PhaseId = "phase1" | "phase2";

export function SeoPhases() {
  const [activePhase, setActivePhase] = useState<PhaseId | null>("phase1");

  const togglePhase = (phase: PhaseId) => {
    setActivePhase((prev) => (prev === phase ? null : phase));
  };

  return (
    <div className="mt-10">
      <div className="grid gap-6 md:grid-cols-2">
        <button
          type="button"
          onClick={() => togglePhase("phase1")}
          aria-expanded={activePhase === "phase1"}
          className={cn(
            "card-lift rounded-2xl border p-6 text-left transition sm:p-8",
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
              Phase 1
            </p>
            <span
              className={cn(
                "text-xs font-medium",
                activePhase === "phase1" ? "text-white/80" : "text-ink-soft",
              )}
            >
              {activePhase === "phase1" ? "Visualisierung ausblenden ↑" : "Ablauf ansehen ↓"}
            </span>
          </div>
          <h3
            className={cn(
              "mt-2 font-display text-2xl",
              activePhase === "phase1" ? "text-white" : "text-forest",
            )}
          >
            Strategische Vorarbeit (ca. 3–4 Wochen)
          </h3>
          <p
            className={cn(
              "mt-3 text-base font-medium",
              activePhase === "phase1" ? "text-white/95" : "text-forest",
            )}
          >
            Wir legen die Basis für eine bessere Sichtbarkeit
          </p>
          <p
            className={cn(
              "mt-3 text-sm leading-relaxed",
              activePhase === "phase1" ? "text-white/80" : "text-ink-soft",
            )}
          >
            (Audit, Zielgruppe, Journey, Nachfrage-Analyse, URL-Plan,
            Keyword-Mapping, Roadmap)
          </p>
        </button>

        <button
          type="button"
          onClick={() => togglePhase("phase2")}
          aria-expanded={activePhase === "phase2"}
          className={cn(
            "card-lift rounded-2xl border p-6 text-left transition sm:p-8",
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
              Phase 2
            </p>
            <span
              className={cn(
                "text-xs font-medium",
                activePhase === "phase2" ? "text-white/80" : "text-ink-soft",
              )}
            >
              {activePhase === "phase2" ? "Visualisierung ausblenden ↑" : "Ablauf ansehen ↓"}
            </span>
          </div>
          <h3
            className={cn(
              "mt-2 font-display text-2xl",
              activePhase === "phase2" ? "text-white" : "text-forest",
            )}
          >
            SEO-Aktivierung & Monitoring
          </h3>
          <p
            className={cn(
              "mt-1 text-xs",
              activePhase === "phase2" ? "text-amber-soft" : "text-copper-deep",
            )}
          >
            nach Abschluss Phase 1 / bis mind. 12 Wochen
          </p>
          <p
            className={cn(
              "mt-3 text-base font-medium",
              activePhase === "phase2" ? "text-white/95" : "text-forest",
            )}
          >
            Gemeinsam starten wir die Umsetzung unserer Roadmap.
          </p>
          <p
            className={cn(
              "mt-3 text-sm leading-relaxed",
              activePhase === "phase2" ? "text-white/80" : "text-ink-soft",
            )}
          >
            (Content-Entwicklung, Content Management, Monitoring, Digital PR,
            Beratung und Sparring)
          </p>
        </button>
      </div>

      {activePhase ? (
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
                <text x="26" y="66" fill="#24748f" fontSize="11" fontWeight="700">WOCHE 1</text>
                <text x="26" y="92" fill="#003764" fontSize="16" fontWeight="700">Ist-Analyse</text>
                <text x="26" y="116" fill="#3a5268" fontSize="12">Technik, Content,</text>
                <text x="26" y="134" fill="#3a5268" fontSize="12">Sichtbarkeit &amp; Wettbewerb</text>

                <path d="M204 100 C216 94, 224 104, 232 100" stroke="#2e8baa" strokeWidth="2.2" fill="none" strokeLinecap="round" />

                <rect x="236" y="36" width="188" height="128" rx="12" fill="#f7f9fb" stroke="#d9e3ec" strokeWidth="1.5" />
                <text x="254" y="66" fill="#24748f" fontSize="11" fontWeight="700">WOCHE 2</text>
                <text x="254" y="92" fill="#003764" fontSize="16" fontWeight="700">Nachfrage &amp; Journey</text>
                <text x="254" y="116" fill="#3a5268" fontSize="12">Suchintention, Prompts</text>
                <text x="254" y="134" fill="#3a5268" fontSize="12">&amp; Zielgruppen-Fragen</text>

                <path d="M432 100 C444 94, 452 104, 460 100" stroke="#2e8baa" strokeWidth="2.2" fill="none" strokeLinecap="round" />

                <rect x="464" y="36" width="188" height="128" rx="12" fill="#f7f9fb" stroke="#d9e3ec" strokeWidth="1.5" />
                <text x="482" y="66" fill="#24748f" fontSize="11" fontWeight="700">WOCHE 3</text>
                <text x="482" y="92" fill="#003764" fontSize="16" fontWeight="700">Architektur &amp; Plan</text>
                <text x="482" y="116" fill="#3a5268" fontSize="12">URL-Struktur, Cluster</text>
                <text x="482" y="134" fill="#3a5268" fontSize="12">&amp; Keyword-Mapping</text>

                <path d="M660 100 C672 94, 680 104, 688 100" stroke="#2e8baa" strokeWidth="2.2" fill="none" strokeLinecap="round" />

                <rect x="692" y="36" width="160" height="128" rx="12" fill="#003764" />
                <text x="710" y="66" fill="#f8d49a" fontSize="11" fontWeight="700">WOCHE 4</text>
                <text x="710" y="92" fill="#ffffff" fontSize="16" fontWeight="700">Roadmap</text>
                <text x="710" y="116" fill="#e2ecf5" fontSize="12">Priorisierte Tasks,</text>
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
                aria-label="Ablauf Phase 2: Content-Produktion, On-Page & Technik, Digital PR & Autorität, Laufendes Monitoring & Sparring"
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
      ) : null}
    </div>
  );
}
