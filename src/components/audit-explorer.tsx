"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export interface CheckpointItem {
  title: string;
  focus: string;
  result: string;
}

export interface DocumentItem {
  title: string;
  subtitle: string;
  format: string;
  benefit: string;
}

export function CheckpointsExplorer({
  items,
  itemLabel = "Prüfpunkt",
  actionLabel = "Mehr erfahren",
}: {
  items: CheckpointItem[];
  itemLabel?: string;
  actionLabel?: string;
}) {
  const [modalIdx, setModalIdx] = useState<number | null>(null);

  useEffect(() => {
    if (modalIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalIdx(null);
      if (e.key === "ArrowRight") {
        setModalIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === "ArrowLeft") {
        setModalIdx((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalIdx, items.length]);

  const active = modalIdx !== null ? items[modalIdx] : null;

  return (
    <>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setModalIdx(idx)}
            className="card-lift group flex flex-col justify-between rounded-2xl border border-line bg-paper p-5 text-left transition hover:border-copper/70"
          >
            <div>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-forest/10 text-xs font-bold text-forest">
                {idx + 1}
              </span>
              <h3 className="mt-3 font-display text-lg text-forest group-hover:text-copper-deep">
                {item.title}
              </h3>
            </div>
            <span className="mt-4 inline-flex items-center text-xs font-semibold text-copper-deep">
              {actionLabel} →
            </span>
          </button>
        ))}
      </div>

      {active !== null && modalIdx !== null ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-deep/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkpoint-modal-title"
          onClick={() => setModalIdx(null)}
        >
          <div
            className="relative w-full max-w-lg border border-line bg-cream p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalIdx(null)}
              aria-label="Schließen"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-line bg-paper text-forest transition hover:border-forest"
            >
              ✕
            </button>

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep">
              {itemLabel} {modalIdx + 1} von {items.length}
            </p>
            <h3
              id="checkpoint-modal-title"
              className="mt-2 pr-8 font-display text-2xl text-forest"
            >
              {active.title}
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-soft sm:text-base">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-forest">
                  Was wir konkret prüfen
                </p>
                <p className="mt-1">{active.focus}</p>
              </div>
              <div className="border-t border-line pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-forest">
                  Euer Ergebnis
                </p>
                <p className="mt-1">{active.result}</p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
              <button
                type="button"
                onClick={() =>
                  setModalIdx((modalIdx - 1 + items.length) % items.length)
                }
                className="text-xs font-semibold text-forest hover:text-copper-deep"
              >
                ← Vorheriger Punkt
              </button>
              <button
                type="button"
                onClick={() => setModalIdx((modalIdx + 1) % items.length)}
                className="text-xs font-semibold text-forest hover:text-copper-deep"
              >
                Nächster Punkt →
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function DocumentsExplorer({ items }: { items: DocumentItem[] }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const doc = items[selectedIdx] ?? items[0];

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2" role="tablist">
        {items.map((item, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={item.title}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedIdx(idx)}
              className={cn(
                "cursor-pointer rounded-t-lg border px-4 py-3 text-left text-sm font-semibold transition",
                isSelected
                  ? "border-forest bg-forest text-white"
                  : "border-line bg-paper text-forest hover:border-copper/60",
              )}
            >
              <span
                className={cn(
                  "mr-2 inline-block text-xs",
                  isSelected ? "text-amber-soft" : "text-copper-deep",
                )}
              >
                0{idx + 1}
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
          Dokument {selectedIdx + 1} von {items.length} · {doc.format}
        </p>
        <h3 className="mt-2 font-display text-2xl text-forest">{doc.title}</h3>
        <p className="mt-1 text-base font-medium text-forest/80">
          {doc.subtitle}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft sm:text-base">
          {doc.benefit}
        </p>
      </div>
    </div>
  );
}
