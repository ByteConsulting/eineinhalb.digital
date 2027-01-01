import {
  CheckpointsExplorer,
  type CheckpointItem,
} from "@/components/audit-explorer";
import { ContactTriggerButton } from "@/components/contact-modal";
import {
  Container,
  CtaBand,
  Section,
  SectionHeading,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website-Relaunch Beratung",
  description:
    "Schmerzfrei zur neuen Website: Unabhängige Relaunch-Begleitung von Konzeption über Agentur-Auswahl bis Go-Live.",
};

const relaunchLevers: CheckpointItem[] = [
  {
    title: "Objektive Agenturauswahl",
    focus:
      "Wir bewerten Pitches neutral und finden den Dienstleister, der fachlich wirklich abliefert – nicht den mit der besten Verkaufspräsentation.",
    result:
      "Ein verlässlicher Umsetzungspartner, der zu Budget, Tech-Stack und Zielen passt.",
  },
  {
    title: "Wasserdichte Briefings",
    focus:
      "Wir schreiben technische und strategische Lastenhefte, die keinen Interpretationsspielraum lassen und teure Überraschungen vermeiden.",
    result:
      "Klare Leistungsbeschreibung ohne Scope Creep und versteckte Nachträge.",
  },
  {
    title: "Tech-Stack nach Bedarf, nicht nach Trend",
    focus:
      "Wir wählen CMS, Shop oder Headless-System unabhängig aus. Das System passt zu euren internen Ressourcen und nicht zu den Vorlieben der Agentur.",
    result:
      "Eine wartbare Plattform, die euer Team im Alltag souverän bedienen kann.",
  },
  {
    title: "Nutzerzentrierte Informationsarchitektur",
    focus:
      "Wir bauen Navigation und URL-Strukturen nach echter Suchintention auf und nicht nach dem Organigramm eures Unternehmens.",
    result:
      "Klare Seitenstruktur, die Besucher und Suchmaschinen sofort verstehen.",
  },
  {
    title: "Absicherung gegen Traffic-Verluste",
    focus:
      "Wir planen die SEO-Migration lückenlos, damit eure Rankings und Umsätze nach dem Livegang nicht einbrechen.",
    result:
      "Geprüfte Redirect-Matrix, saubere Indexierung und geschützte Sichtbarkeit ab Tag 1.",
  },
  {
    title: "Conversion statt Bauchgefühl",
    focus:
      "Wir lenken die Diskussion weg vom Designgeschmack und hin zu einer datengetriebenen Customer Journey.",
    result:
      "Seiten und Nutzerflüsse, die messbar auf Anfragen und Abschlüsse einzahlen.",
  },
  {
    title: "Laufende Qualitätssicherung",
    focus:
      "Wir testen die Staging-Umgebung (Testsystem) regelmäßig auf SEO, Technik und UX, bevor Fehler im finalen Code landen.",
    result:
      "Frühzeitige Fehlererkennung und saubere Abnahme statt Chaos kurz vor Livegang.",
  },
  {
    title: "Kontinuierlicher Prozess statt Projektende",
    focus:
      "Wir legen direkt ein Backlog für die Zeit nach dem Livegang an. Ein Relaunch ist der Startpunkt für Optimierung, nicht das Ende.",
    result:
      "Konkrete Roadmap für kontinuierliche Weiterentwicklung nach dem Launch.",
  },
];

const relaunchSteps = [
  {
    step: "1",
    title: "Setup & Status Quo",
    body: "Wir machen Kassensturz. Wir analysieren, welche aktuellen Inhalte, Rankings und Funktionen zwingend erhalten bleiben müssen und was endgültig wegkann. Wir definieren eure wirtschaftlichen Ziele, damit der Relaunch kein reines Design-Update wird, sondern messbar auf euer Geschäft einzahlt.",
  },
  {
    step: "2",
    title: "Konzept & wasserdichtes Lastenheft",
    body: "Wir gießen eure Anforderungen in klare Vorgaben. Wir definieren die optimale Seitenstruktur, den passenden Tech-Stack und die SEO-Spezifikationen. Das Ergebnis ist ein Briefing, das externen Agenturen keinen Interpretationsspielraum für teure Nachverhandlungen (Scope Creep) lässt.",
  },
  {
    step: "3",
    title: "Agentur-Auswahl & Pitch-Bewertung",
    body: "Wir übersetzen das Agentur-Sprech. Wenn ihr noch keinen Dienstleister habt, sichten wir Angebote, prüfen Pitches auf fachliche Substanz und helfen euch, den Partner zu finden, der technisch und strategisch wirklich abliefert – und nicht nur die buntesten Slides präsentiert.",
  },
  {
    step: "4",
    title: "Qualitätssicherung (QA) & Projektsteuerung",
    body: "Die Agentur setzt um, wir kontrollieren. Wir bleiben während der gesamten Entwicklungsphase euer Ansprechpartner. Wir testen Zwischenstände auf der Staging-Umgebung (Testsystem) auf Herz und Nieren, decken SEO- oder UX-Fehler auf und fordern Korrekturen ein, bevor sie in den finalen Code gegossen werden.",
  },
  {
    step: "5",
    title: "Go-Live Absicherung & Monitoring",
    body: "Der kritischste Tag des gesamten Projekts. Wir begleiten den Livegang engmaschig. Wir prüfen Weiterleitungen (Redirects), Tracking-Setups und Indexierungs-Freigaben, um zu garantieren, dass euer hart erarbeiteter Traffic und eure Rankings nicht über Nacht ins Bodenlose stürzen.",
  },
];

export default function RelaunchPage() {
  return (
    <>
      <Section className="pt-10 sm:pt-14">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-copper">
            Relaunch Beratung
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-forest sm:text-5xl">
            Schmerzfrei zur neuen Website
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
            Ein Relaunch scheitert nie am Design. Er scheitert wenn die
            Ergebnisse ausbleiben. Wir begleiten den Relaunch, damit deine
            Ziele erreicht werden.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ContactTriggerButton preset="rel" size="lg">
              Relaunch ohne Schmerzen →
            </ContactTriggerButton>
            <Button href="/code" variant="outline" size="lg">
              Umsetzung ansehen
            </Button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Wir klären:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft sm:text-base">
                <li className="flex gap-2">
                  <span className="text-copper">▸</span>
                  <span>Was ist für den Relaunch wirklich nötig?</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-copper">▸</span>
                  <span>Wen brauchen wir am Tisch?</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-copper">▸</span>
                  <span>Welche Kosten muss ich tatsächlich einplanen?</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Wie du nix falsch machen kannst:
              </p>
              <h3 className="mt-2 font-display text-2xl text-forest">
                Stell den User in den Fokus deines Website-Relaunchs.
              </h3>
              <p className="mt-4 text-base font-medium text-copper-deep">
                Wie? Meld dich! :-)
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-sand/60">
        <Container>
          <SectionHeading
            eyebrow="Warum Relaunch-Begleitung?"
            eyebrowVariant="tag"
            title="Die 8 Hebel für einen erfolgreichen Livegang"
            lead="Klickt auf einen Hebel, um mehr zu erfahren."
          />
          <CheckpointsExplorer
            items={relaunchLevers}
            itemLabel="Hebel"
            actionLabel="Mehr erfahren"
          />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Euer Einstieg"
            eyebrowVariant="tag"
            title="Besser jetzt als Schadensbegrenzung danach"
            lead="Wo ihr aktuell steht, ist zweitrangig. Wir steigen genau dort ein, wo ihr fachliche Rückendeckung braucht."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Die Planung liegt noch komplett vor euch",
                body: "Wir starten mit dem Status quo und euren Zielen.",
                cta: "Einstieg ab Schritt 1 →",
              },
              {
                step: "3",
                title: "Ihr vergleicht ratlos drei Agenturangebote",
                body: "Wir prüfen die Angebote auf fachliche Substanz und helfen euch bei der Auswahl.",
                cta: "Einstieg ab Schritt 3 →",
              },
              {
                step: "4",
                title: "Das Projekt läuft bereits und hakt",
                body: "Wir testen den Zwischenstand, decken Fehler auf und fordern Korrekturen ein.",
                cta: "Einstieg ab Schritt 4 →",
              },
            ].map((card) => (
              <div
                key={card.step}
                className="card-lift flex flex-col justify-between rounded-2xl border border-line bg-paper p-6"
              >
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-forest text-xs font-bold text-white">
                    {card.step}
                  </span>
                  <h3 className="mt-4 font-display text-xl text-forest">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {card.body}
                  </p>
                </div>
                <div className="mt-5">
                  <ContactTriggerButton preset="rel" variant="outline" size="sm">
                    {card.cta}
                  </ContactTriggerButton>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-sand/40">
        <Container>
          <SectionHeading
            eyebrow="Unser Fahrplan"
            eyebrowVariant="tag"
            title="Eure Relaunch-Begleitung Schritt für Schritt"
          />
          <ol className="mt-10 space-y-6">
            {relaunchSteps.map((step) => (
              <li
                key={step.step}
                className="grid gap-3 border-t border-line pt-6 sm:grid-cols-[4rem_1fr]"
              >
                <span className="font-display text-3xl text-copper">
                  0{step.step}
                </span>
                <div>
                  <h3 className="font-display text-2xl text-forest">{step.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Investition"
            eyebrowVariant="tag"
            title="Website-Relaunch Begleitung"
          />
          <div className="mt-8 rounded-2xl border border-forest bg-forest p-6 text-white sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <p className="text-sm leading-relaxed text-white/85">
                  Fachliche Rückendeckung für euren Relaunch, von der Planung
                  bis zum Livegang.
                </p>
                <p className="mt-5 font-display text-3xl sm:text-4xl">
                  Preis auf Anfrage
                </p>
                <p className="mt-2 text-sm text-white/75">
                  Der Aufwand hängt davon ab, wo ihr gerade steht und welche
                  Unterstützung ihr braucht.
                </p>
                <div className="mt-6">
                  <ContactTriggerButton
                    preset="rel"
                    className="bg-amber text-forest-deep hover:bg-amber-soft"
                    size="lg"
                  >
                    Relaunch ohne Schmerzen →
                  </ContactTriggerButton>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm text-white/85">
                {[
                  "Status quo: was bleibt und was wegkann",
                  "Lastenheft: Seitenstruktur, Tech-Stack und SEO",
                  "Agenturauswahl: Angebote und Pitches im Check",
                  "Qualitätssicherung: Tests während der Entwicklung",
                  "Livegang: Weiterleitungen, Tracking und Indexierung",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-amber-soft" aria-hidden="true">
                      ▸
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-sand/40">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-copper-deep">
              Über uns
            </p>
            <h2 className="mt-3 font-display text-3xl text-forest sm:text-4xl">
              Expertise aus der Praxis für die Praxis
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              Nach 15 Jahren Online Marketing und über 15 Jahren Softwareentwicklung
              wissen wir, warum Projekte scheitern, wie Budgets verbrannt werden –
              und wie man es richtig macht. Ihr bekommt von uns ungefilterte
              Empfehlungen, echte Insights und strategisches Sparring auf Augenhöhe.
            </p>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Der Relaunch ohne Schmerzen und mit Ergebnissen."
        signoff={"Ich freue mich, von euch zu hören!\nTorben"}
      >
        <ContactTriggerButton preset="rel" size="lg">
          Relaunch mit Torben planen →
        </ContactTriggerButton>
      </CtaBand>
    </>
  );
}
