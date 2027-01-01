"use client";

import { ContactTriggerButton } from "@/components/contact-modal";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface TimelinePhase {
  num: number;
  title: string;
  time: string;
  body: string;
  startPct: number;
  widthPct: number;
}

const phases: TimelinePhase[] = [
  {
    num: 1,
    title: "Kick-off & Setup",
    time: "Woche 1",
    body: "Wir klären eure wirtschaftlichen Ziele und checken euer internes Setup. Ihr übergebt uns die Systemzugänge – und wir starten ohne langes Vorgeplänkel direkt in die Arbeit.",
    startPct: 0,
    widthPct: 8.33,
  },
  {
    num: 2,
    title: "Die Auditphase",
    time: "Woche 2 bis 4",
    body: "Wir durchleuchten euer komplettes digitales Marketing datenbasiert und zu 100 % objektiv. Wir decken auf, wo aktuell Budget versickert und wo eure echten Hebel liegen.",
    startPct: 8.33,
    widthPct: 8.33,
  },
  {
    num: 3,
    title: "Strategiephase",
    time: "Woche 5 bis 8",
    body: "Wir übersetzen die Daten in einen konkreten Plan für euer Online Marketing. Ab sofort stellt ihr den User in den Mittelpunkt. Wir priorisieren Kanäle, definieren die Customer Journey und erstellen Konzepte, Briefings und Content-Pläne.",
    startPct: 16.66,
    widthPct: 16.67,
  },
  {
    num: 4,
    title: "Aktivierungsphase",
    time: "ab dem 3. Monat",
    body: "Die Roadmap startet. Euer Team übernimmt das operative Steuer, wir halten euch den strategischen Rücken frei. Wir wachen über die KPIs, stehen als Sparringspartner für Rückfragen bereit und sichern die Qualität bei der Umsetzung.",
    startPct: 33.33,
    widthPct: 66.67,
  },
];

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

export function StrategieTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = phases[activeIdx] ?? phases[0];

  return (
    <div id="fahrplan">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-soft">
            Fahrplan
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-white sm:text-4xl">
            Unser Fahrplan: Schritt für Schritt zum erfolgreichen Marketing
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded bg-white/15 px-3 py-1.5 font-semibold text-white">
            Mindestens 6 Monate
          </span>
          <span className="rounded bg-amber px-3 py-1.5 font-semibold text-forest-deep">
            12 Monate empfohlen
          </span>
        </div>
      </div>

      {/* 12-Month Visual Bar */}
      <div className="mt-10 hidden md:block">
        <div className="grid grid-cols-12 gap-1 text-center text-[11px] font-medium text-white/70">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="pb-2">
              Monat {i + 1}
            </div>
          ))}
        </div>
        <div className="relative h-3 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="absolute top-0 h-full rounded-full bg-amber transition-all duration-300"
            style={{
              left: `${active.startPct}%`,
              width: `${active.widthPct}%`,
            }}
          />
        </div>
      </div>

      {/* Phase Tabs */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {phases.map((p, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={p.num}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "cursor-pointer rounded-xl border p-4 text-left transition",
                isSelected
                  ? "border-amber bg-white text-forest shadow-md"
                  : "border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10",
              )}
            >
              <p
                className={cn(
                  "text-xs font-bold uppercase tracking-wider",
                  isSelected ? "text-copper-deep" : "text-amber-soft",
                )}
              >
                {p.time}
              </p>
              <p className="mt-1 font-display text-lg">
                {p.num}. {p.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Phase Detail */}
      <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-soft">
          Phase {active.num} · {active.time}
        </p>
        <h3 className="mt-2 font-display text-2xl text-white">{active.title}</h3>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/85">
          {active.body}
        </p>
      </div>

      {/* Warum 6 bis 12 Monate? */}
      <div className="mt-12 border-t border-white/15 pt-10">
        <h3 className="font-display text-2xl text-white">
          Warum 6 bis 12 Monate?
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/80 sm:text-base">
          Eine strategische Basis entsteht nicht über Nacht, und neue Ads allein
          reichen dafür nicht. Wir setzen früher an: bei euren Daten, euren
          Zielgruppen und euren Abläufen.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cycleSteps.map((step, idx) => (
            <div key={step.title} className="border-t border-white/15 pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-soft">
                0{idx + 1} · {step.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const questions = [
  {
    q: "Habt ihr einen klaren Marketing-Fahrplan für mind. 12 Monate?",
    a: "Der Redaktionsplan für Instagram zählt nicht.",
  },
  {
    q: "Werden Entscheidungen ausschließlich auf Datenbasis getroffen?",
    a: "Die Meinung der Kollegen ist keine Datenbasis.",
  },
  {
    q: "Sind Reporting und Optimierung fester Bestandteil?",
    a: "Ein neuer News-Beitrag ist kein Optimierungsprozess.",
  },
  {
    q: "Kennt ihr Nutzerzahlen und Quellen eurer Website?",
    a: "Na, komm schon.",
  },
];

export function SetupSelfCheck() {
  const [answers, setAnswers] = useState<Array<"ja" | "nein" | null>>([
    null,
    null,
    null,
    null,
  ]);

  const setAnswer = (index: number, value: "ja" | "nein") => {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const doneCount = answers.filter((a) => a !== null).length;
  const noCount = answers.filter((a) => a === "nein").length;
  const shouldTalk = noCount >= 2;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-md bg-forest/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest">
            Selbstcheck
          </span>
          <h2 className="mt-3 font-display text-3xl text-forest sm:text-4xl">
            Ein paar Fragen an euer aktuelles Setup:
          </h2>
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-copper-deep">
          {doneCount} von {questions.length} beantwortet
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {questions.map((item, idx) => {
          const val = answers[idx];
          return (
            <div
              key={item.q}
              className={cn(
                "flex flex-col justify-between rounded-2xl border p-5 transition sm:p-6",
                val !== null
                  ? "border-forest bg-paper shadow-sm"
                  : "border-line bg-paper",
              )}
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-copper-deep">
                  Frage {idx + 1} von {questions.length}
                </p>
                <p className="mt-2 font-semibold text-forest">{item.q}</p>
                <p className="mt-1.5 text-sm text-ink-soft">{item.a}</p>
              </div>
              <div className="mt-4 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setAnswer(idx, "ja")}
                  aria-pressed={val === "ja"}
                  className={cn(
                    "min-w-[84px] cursor-pointer rounded border px-4 py-2 text-sm font-semibold transition",
                    val === "ja"
                      ? "border-forest bg-forest text-white"
                      : "border-forest/40 bg-cream text-forest hover:border-forest",
                  )}
                >
                  Ja
                </button>
                <button
                  type="button"
                  onClick={() => setAnswer(idx, "nein")}
                  aria-pressed={val === "nein"}
                  className={cn(
                    "min-w-[84px] cursor-pointer rounded border px-4 py-2 text-sm font-semibold transition",
                    val === "nein"
                      ? "border-forest bg-forest text-white"
                      : "border-forest/40 bg-cream text-forest hover:border-forest",
                  )}
                >
                  Nein
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {shouldTalk ? (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-forest bg-forest p-6 text-white sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-2xl">Wir sollten uns unterhalten.</p>
            <p className="mt-1 text-sm text-white/80">
              {noCount}x Nein – höchste Zeit für Klarheit und einen festen
              Fahrplan.
            </p>
          </div>
          <ContactTriggerButton
            preset="om"
            className="bg-amber text-forest-deep hover:bg-amber-soft"
            size="md"
          >
            Online Marketing aufräumen! →
          </ContactTriggerButton>
        </div>
      ) : null}
    </div>
  );
}
