import { ContactTriggerButton } from "@/components/contact-modal";
import {
  Container,
  CtaBand,
  PriceCard,
  Section,
  SectionHeading,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import { WorkshopsBuilder } from "@/components/workshops-builder";
import { pricing } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workshops & Schulungen",
  description:
    "Skills fürs Unternehmen: Maßgeschneiderte Online-Marketing-Workshops zu Strategie, SEO/GEO, Content und UX.",
};

const workshopSteps = [
  {
    step: "1",
    title: "Themen auswählen",
    body: "Ihr stellt euch oben die Themen zusammen, die euch aktuell fehlen.",
  },
  {
    step: "2",
    title: "Kostenloses Erstgespräch",
    body: "Wir schauen uns eure Situation an und klären, was euer Team wirklich braucht.",
  },
  {
    step: "3",
    title: "Euer Workshop",
    body: "Wir konzipieren den Workshop nach eurem Bedarf und erarbeiten die Inhalte gemeinsam mit eurem Team.",
  },
];

export default function WorkshopsPage() {
  return (
    <>
      <Section className="pt-10 sm:pt-14">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-copper-deep">
            Workshops
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-forest sm:text-5xl">
            Skills fürs Unternehmen
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
            Zu viel Strategie-Blabla? Ihr braucht einen Deep Dive fürs Team?
            Gerade jetzt, mit KI-Suche und wachsender Kanalkomplexität, ist der
            richtige Zeitpunkt, Know-how intern aufzubauen.
          </p>
          <div className="mt-8">
            <Button href="#themen" size="lg">
              Workshop zusammenstellen ↓
            </Button>
          </div>
        </Container>
      </Section>

      <Section className="bg-sand/60">
        <Container>
          <SectionHeading
            eyebrow="Deep Dive Online Marketing"
            eyebrowVariant="tag"
            title="Euer Workshop. Eure Agenda."
            lead="Holt euch genau das Know-how ins Haus, das euch aktuell fehlt. Aus den Disziplinen Strategie, SEO/GEO, Content und UX/CRO stellt ihr euch euren individuellen Workshop zusammen: praxisnah, datenbasiert und direkt auf eure Herausforderungen zugeschnitten. So bekommt ihr das Know-how für ein handlungsfähiges Team."
          />

          <div className="mt-6 flex flex-wrap gap-2">
            {["Strategie", "SEO/GEO", "Content", "UX/CRO"].map((badge) => (
              <span
                key={badge}
                className="rounded-md bg-forest/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep">
              Themenauswahl
            </p>
            <h3 className="mt-2 font-display text-2xl text-forest sm:text-3xl">
              Übersicht der Themenbereiche
            </h3>
            <p className="mt-2 text-sm text-ink-soft sm:text-base">
              Wählt die Themen aus, die euer Team weiterbringen.
            </p>
            <WorkshopsBuilder />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="So läuft es ab"
            eyebrowVariant="tag"
            title="In drei Schritten zu eurem Workshop"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {workshopSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-line bg-paper p-6"
              >
                <span className="font-display text-3xl text-copper">
                  {s.step}.
                </span>
                <h3 className="mt-3 font-display text-xl text-forest">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {s.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 max-w-xl">
            <PriceCard {...pricing.workshop} featured />
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Lasst uns euren Workshop planen!"
        lead="Kostenloses Erstgespräch – wir schauen uns eure Situation an und sagen klar, was als Nächstes Sinn ergibt."
        signoff={"Ich freue mich, von euch zu hören!\nTorben"}
      >
        <ContactTriggerButton preset="ws" size="lg">
          Workshop mit Torben planen →
        </ContactTriggerButton>
      </CtaBand>
    </>
  );
}
