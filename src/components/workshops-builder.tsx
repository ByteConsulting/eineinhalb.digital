"use client";

import { ContactTriggerButton } from "@/components/contact-modal";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface WorkshopTopic {
  label: string;
  desc: string;
}

const workshopTopics: WorkshopTopic[] = [
  { label: "SEO", desc: "SEO/GEO oder wie das jetzt heißt" },
  {
    label: "Website-Content",
    desc: "Eure Website bringt nicht das, was ihr euch erhofft",
  },
  {
    label: "Online-Marketing-Kanäle",
    desc: "Wie kommen User überhaupt zu euch?",
  },
  {
    label: "Online-Marketing-Strategie",
    desc: "Online-Marketing-Klarheit schaffen",
  },
  { label: "UX & CRO", desc: "Mit User-Daten arbeiten und optimieren" },
  {
    label: "Customer Journey",
    desc: "Eure Wunschkundschaft wirklich kennenlernen",
  },
  { label: "Funnel", desc: "Was weckt den Bedarf bei eurer Kundschaft?" },
  {
    label: "Paid Ads",
    desc: "Alles, wofür ihr an Google, Meta etc. bezahlt",
  },
];

export function WorkshopsBuilder() {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleTopic = (label: string) => {
    setSelected((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  return (
    <div id="themen" className="mt-10">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {workshopTopics.map((topic) => {
          const isSelected = selected.includes(topic.label);
          return (
            <button
              key={topic.label}
              type="button"
              onClick={() => toggleTopic(topic.label)}
              aria-pressed={isSelected}
              className={cn(
                "card-lift flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition",
                isSelected
                  ? "border-forest bg-forest text-white shadow-md"
                  : "border-line bg-paper text-forest hover:border-copper/70",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex h-6 w-6 items-center justify-center rounded text-xs font-bold",
                      isSelected
                        ? "bg-amber text-forest-deep"
                        : "border border-line bg-cream text-forest",
                    )}
                    aria-hidden="true"
                  >
                    {isSelected ? "✓" : "+"}
                  </span>
                </div>
                <h4
                  className={cn(
                    "mt-3 font-display text-lg",
                    isSelected ? "text-white" : "text-forest",
                  )}
                >
                  {topic.label}
                </h4>
                <p
                  className={cn(
                    "mt-1.5 text-sm leading-relaxed",
                    isSelected ? "text-white/80" : "text-ink-soft",
                  )}
                >
                  {topic.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-paper p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep">
            Eure Auswahl ({selected.length} Themen)
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            {selected.length > 0
              ? selected.join(" · ")
              : "Wählt oben ein oder mehrere Themen aus – oder startet direkt ins Gespräch."}
          </p>
        </div>
        <ContactTriggerButton preset="ws" themes={selected} size="lg">
          Workshop-Planung starten! →
        </ContactTriggerButton>
      </div>
    </div>
  );
}
