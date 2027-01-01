"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

export type ContactPresetKey =
  | "default"
  | "audit"
  | "seoaudit"
  | "om"
  | "seo"
  | "rel"
  | "ws"
  | "code"
  | "torben"
  | "daniel";

interface PresetContent {
  eyebrow: string;
  heading: string;
  text: string;
  buttonLabel: string;
  thanks: string;
}

const presets: Record<ContactPresetKey, PresetContent> = {
  default: {
    eyebrow: "Erstgespräch",
    heading: "Lasst uns den Blindflug beenden",
    text: "Sagt uns kurz, worum es geht. Wir melden uns innerhalb von 24 Stunden mit einem Terminvorschlag.",
    buttonLabel: "Anfrage senden",
    thanks: "Wir melden uns innerhalb von 24 Stunden bei euch.",
  },
  audit: {
    eyebrow: "Online Marketing Audit",
    heading: "Schafft Klarheit in eurem Online Marketing",
    text: "Wir melden uns und besprechen mit euch, wie das Audit abläuft.",
    buttonLabel: "Audit anfragen",
    thanks: "Wir melden uns innerhalb von 24 Stunden mit Terminvorschlägen für euer Audit.",
  },
  seoaudit: {
    eyebrow: "SEO/GEO & Content Audit",
    heading: "Schafft Klarheit über eure Sichtbarkeit",
    text: "Wir melden uns und besprechen mit euch, wie das Audit abläuft.",
    buttonLabel: "Audit anfragen",
    thanks: "Wir melden uns innerhalb von 24 Stunden mit Terminvorschlägen für euer SEO/GEO Audit.",
  },
  om: {
    eyebrow: "Nutzerorientiertes Online Marketing",
    heading: "Lasst uns euer Online Marketing aufräumen",
    text: "Wir schauen uns eure Situation an und besprechen mit euch die nächsten Schritte.",
    buttonLabel: "Online Marketing aufräumen",
    thanks: "Torben meldet sich innerhalb von 24 Stunden bei euch.",
  },
  seo: {
    eyebrow: "SEO/GEO & Content",
    heading: "Lasst uns SEO richtig angehen",
    text: "Wir schauen uns eure Situation an und besprechen mit euch die nächsten Schritte.",
    buttonLabel: "SEO angehen",
    thanks: "Torben meldet sich innerhalb von 24 Stunden bei euch.",
  },
  rel: {
    eyebrow: "Website-Relaunch",
    heading: "Lasst uns euren Relaunch planen",
    text: "Wir klären mit euch, wo ihr gerade steht und welche Unterstützung ihr braucht.",
    buttonLabel: "Relaunch anfragen",
    thanks: "Wir melden uns innerhalb von 24 Stunden bei euch.",
  },
  ws: {
    eyebrow: "Workshops",
    heading: "Lasst uns euren Workshop planen",
    text: "Wir schauen uns eure ausgewählten Themen an und stimmen die Agenda mit euch ab.",
    buttonLabel: "Workshop anfragen",
    thanks: "Torben meldet sich innerhalb von 24 Stunden mit einem Vorschlag für eure Agenda.",
  },
  code: {
    eyebrow: "Code & Automatisierung",
    heading: "Software-Konzepte & Schnittstellen planen",
    text: "Sagt uns kurz, welche Systeme, Integrationen oder Performance-Ziele anstehen.",
    buttonLabel: "Projekt anfragen",
    thanks: "Daniel meldet sich innerhalb von 24 Stunden bei euch.",
  },
  torben: {
    eyebrow: "Online Marketing mit Torben",
    heading: "Online Marketing aufräumen & planen",
    text: "Wir schauen uns eure Situation an und klären in 30 Minuten die nächsten sinnvollen Schritte.",
    buttonLabel: "Termin mit Torben anfragen",
    thanks: "Torben meldet sich innerhalb von 24 Stunden bei euch.",
  },
  daniel: {
    eyebrow: "Software & Architektur mit Daniel",
    heading: "Software-Konzepte upgraden",
    text: "Sagt uns kurz, worum es technisch geht. Daniel meldet sich direkt bei euch.",
    buttonLabel: "Termin mit Daniel anfragen",
    thanks: "Daniel meldet sich innerhalb von 24 Stunden bei euch.",
  },
};

interface ContactModalContextValue {
  openModal: (preset?: ContactPresetKey, themes?: string[]) => void;
  closeModal: () => void;
}

const ContactModalContext = createContext<ContactModalContextValue | null>(null);

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) {
    throw new Error("useContactModal must be used inside ContactModalProvider");
  }
  return ctx;
}

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [presetKey, setPresetKey] = useState<ContactPresetKey>("default");
  const [themes, setThemes] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const openModal = useCallback(
    (preset: ContactPresetKey = "default", selectedThemes: string[] = []) => {
      setPresetKey(preset);
      setThemes(selectedThemes);
      setError(null);
      setSent(false);
      setOpen(true);
    },
    [],
  );

  const closeModal = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeModal]);

  const preset = presets[presetKey] ?? presets.default;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Bitte gebt einen Namen an.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Bitte gebt eine gültige E-Mail-Adresse an.");
      return;
    }
    setError(null);
    setSent(true);
  };

  return (
    <ContactModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      {open ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-deep/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto border border-line bg-cream p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Schließen"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-line bg-paper text-forest transition hover:border-forest"
            >
              ✕
            </button>

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep">
              {preset.eyebrow}
            </p>
            <h2
              id="contact-modal-title"
              className="mt-2 pr-8 font-display text-2xl text-forest sm:text-3xl"
            >
              {preset.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {preset.text}
            </p>

            {themes.length > 0 ? (
              <div className="mt-4 border border-line bg-sand/60 p-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-forest">
                  Eure Themen:
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {themes.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-forest/10 px-2.5 py-1 text-xs font-semibold text-forest"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {sent ? (
              <div className="mt-6 border border-forest/20 bg-paper p-6 text-center">
                <p className="font-display text-xl text-forest">
                  Danke für eure Anfrage!
                </p>
                <p className="mt-2 text-sm text-ink-soft">{preset.thanks}</p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-5 inline-flex h-10 items-center justify-center bg-forest px-5 text-sm font-medium text-cream transition hover:bg-forest-deep"
                >
                  Schließen
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <p className="text-xs text-ink-soft">Felder mit * sind Pflichtfelder.</p>
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-sm font-medium text-forest"
                  >
                    Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Euer Name"
                    className="mt-1.5 w-full border border-line bg-paper px-3.5 py-2.5 text-sm text-forest outline-none focus:border-forest"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-sm font-medium text-forest"
                  >
                    E-Mail *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@unternehmen.de"
                    className="mt-1.5 w-full border border-line bg-paper px-3.5 py-2.5 text-sm text-forest outline-none focus:border-forest"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-message"
                    className="block text-sm font-medium text-forest"
                  >
                    Nachricht
                  </label>
                  <textarea
                    id="modal-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Kurz zu eurer Ausgangslage oder eurem Ziel..."
                    className="mt-1.5 w-full border border-line bg-paper px-3.5 py-2.5 text-sm text-forest outline-none focus:border-forest"
                  />
                </div>

                {error ? (
                  <p className="border border-red-300 bg-red-50 px-3 py-2 text-xs font-medium text-red-800">
                    {error}
                  </p>
                ) : null}

                <p className="text-xs leading-relaxed text-ink-soft">
                  Wir verwenden eure Angaben, um eure Anfrage zu bearbeiten. Mehr dazu
                  steht in unserer{" "}
                  <Link
                    href="/datenschutz"
                    onClick={closeModal}
                    className="underline hover:text-forest"
                  >
                    Datenschutzerklärung
                  </Link>
                  .
                </p>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-medium text-copper-deep">
                    ✓ Wir antworten innerhalb von 24 Stunden.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex h-11 cursor-pointer items-center justify-center bg-forest px-5 text-sm font-medium text-cream transition hover:bg-forest-deep"
                  >
                    {preset.buttonLabel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </ContactModalContext.Provider>
  );
}

export function ContactTriggerButton({
  preset = "default",
  themes,
  children,
  variant = "primary",
  size = "lg",
  className,
}: {
  preset?: ContactPresetKey;
  themes?: string[];
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const { openModal } = useContactModal();
  const styles = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 font-medium tracking-tight transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2",
    variant === "primary" &&
      "bg-forest text-cream hover:bg-forest-deep hover:-translate-y-0.5",
    variant === "outline" &&
      "border border-forest/30 bg-transparent text-forest hover:border-forest hover:bg-forest/5",
    variant === "ghost" && "text-ink-soft hover:bg-forest/5 hover:text-forest",
    size === "sm" && "h-9 px-4 text-sm",
    size === "md" && "h-11 px-5 text-sm",
    size === "lg" && "h-12 px-6 text-base",
    className,
  );

  return (
    <button
      type="button"
      onClick={() => openModal(preset, themes)}
      className={styles}
    >
      {children}
    </button>
  );
}
