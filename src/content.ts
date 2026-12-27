// All site copy lives here, in both languages, so updating the CV means
// editing this file instead of hunting through components.

export type Lang = "en" | "de";

export interface FactItem {
  label: string;
  value: string;
}

export interface ImpactItem {
  value: string;
  label: string;
}

export interface FocusItem {
  title: string;
  body: string;
}

export interface Agent {
  name: string;
  trigger: string;
  does: string;
  safe: string;
  demoKey?: DemoKey;
}

export type DemoKind = "price" | "match";

export interface PriceStep {
  label: string;
  detail: string;
  price: string;
}

export interface MatchStep {
  label: string;
  detail: string;
  verdict: string;
  ok: boolean;
  icon: "stock" | "genuine" | "wrong";
}

export interface Demo {
  label: string;
  badge: string;
  title: string;
  kind: DemoKind;
  before: string;
  beforeText: string;
  after: string;
  afterText: string;
  toyName: string;
  toyCond: string;
  runLabel: string;
  againLabel: string;
  closeLabel: string;
  checking: string;
  steps: PriceStep[] | MatchStep[];
  guardHeading: string;
  guards: string[];
  finalHeading: string;
  finalPrice?: string;
  finalBadge?: string;
  finalExplain: string;
}

export type DemoKey =
  | "pricing"
  | "itemReview"
  | "selfHealing"
  | "engineering"
  | "feedbackTriage"
  | "semanticSync";

export interface PaperSection {
  heading: string;
  text?: string;
  list?: string[];
  badges?: string[];
}

export interface Paper {
  title: string;
  sections: PaperSection[];
}

export type ProjectCover = "thesis" | "hepatitis" | "ecommerce" | "forecast" | "dashboard";

export interface Project {
  title: string;
  logo: string;
  cover?: ProjectCover;
  imgSrc?: "governance" | "marktzeit";
  live?: string;
  paperLabel?: string;
  description: string;
  badges: string[];
  paper?: Paper;
  baseModel?: string;
  github?: string;
  liveUrl?: string;
  pdf?: string;
  private?: boolean;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SiteContent {
  nav: { about: string; agents: string; projects: string; contact: string };
  about: {
    heading: string;
    bio: string[];
    focusLabel: string;
    focus: FocusItem[];
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    titleAccent: string;
    lede: string;
    roleTag: string;
    cta: { email: string; linkedin: string; github: string };
    facts: { location: string; items: FactItem[] };
  };
  agents: {
    countLabel: string;
    heading: string;
    intro: string;
    flowHeading: string;
    flowSteps: { label: string; detail: string }[];
    examplesHeading: string;
  };
  impact: { heading: string; items: ImpactItem[] };
  projects: {
    heading: string;
    intro: string;
    openPdf: string;
    openPaper: string;
    openGithub: string;
    baseModel: string;
    privateNote: string;
    visitSite: string;
  };
  stack: {
    heading: string;
    groups: SkillGroup[];
    education: { heading: string; degree: string; school: string; dates: string; note: string };
    languages: { heading: string; items: string };
  };
  footer: { heading: string; cta: string; location: string; rights: string };
}

// ---------------------------------------------------------------- agents --

const AGENTS: Record<Lang, Agent[]> = {
  en: [
    {
      name: "Pricing Review Agent",
      trigger: "New or changed listing price",
      does: "Reviews the AI-proposed price against market comps before it goes live.",
      safe: "Only escalates to a human when its confidence is low, confidence is scored against internal rules, not a guess.",
      demoKey: "pricing",
    },
    {
      name: "Item Review Agent",
      trigger: "Before publication",
      does: "Checks classification, condition and description quality on every new item.",
      safe: "Flags and holds items that fail the checklist.",
      demoKey: "itemReview",
    },
    {
      name: "Engineering Agent",
      trigger: "New project, rules and features specified up front",
      does: "Builds the project as a monorepo, database, then backend, then frontend, in order, broken into sprints and tasks.",
      safe: "Each task runs through three agents: one that builds it, one that checks it matches spec, one that checks it's actually correct. Any failure gets fixed before moving on, and the full context of what was done and why is kept at the end.",
      demoKey: "engineering",
    },
    {
      name: "Self-Healing Fix Agent",
      trigger: "User feedback, wrong ID or a bad photo crop",
      does: "Re-runs the analysis on a stronger model (Opus), reads the relevant code, and patches whatever caused the miss.",
      safe: "Tests the fix against real, already-approved data before opening a PR, and messages Marina with what happened, what changed, and the test results.",
      demoKey: "selfHealing",
    },
    {
      name: "Feedback Triage Agent",
      trigger: "New message in the team feedback channel",
      does: "Reads a piece of feedback and turns it into a rated, actionable task on the right board.",
      safe: "Checks for a matching open task first, so the same issue never gets filed twice.",
      demoKey: "feedbackTriage",
    },
    {
      name: "Semantic Layer Agent",
      trigger: "Every night, after the day's data loads",
      does: "Checks the warehouse for schema changes, resolves confirmed data anomalies into the semantic layer, and suggests metrics the dashboards are still missing.",
      safe: "Only registers an anomaly once a person has confirmed the explanation on its task, and only applies changes that add a field or a test on its own; anything else is flagged to a human.",
      demoKey: "semanticSync",
    },
  ],
  de: [
    {
      name: "Preisprüfungs-Agent",
      trigger: "Neuer oder geänderter Angebotspreis",
      does: "Prüft den von der KI vorgeschlagenen Preis gegen Marktvergleiche, bevor er live geht.",
      safe: "Eskaliert nur an einen Menschen, wenn die Konfidenz niedrig ist, die Konfidenz wird anhand interner Regeln berechnet, nicht geraten.",
      demoKey: "pricing",
    },
    {
      name: "Artikelprüfungs-Agent",
      trigger: "Vor Veröffentlichung",
      does: "Prüft Klassifizierung, Zustand und Beschreibungsqualität jedes neuen Artikels.",
      safe: "Markiert und hält Artikel zurück, die die Checkliste nicht bestehen.",
      demoKey: "itemReview",
    },
    {
      name: "Engineering-Agent",
      trigger: "Neues Projekt, Regeln und Features vorab definiert",
      does: "Baut das Projekt als Monorepo, Datenbank, dann Backend, dann Frontend, in dieser Reihenfolge, aufgeteilt in Sprints und Tasks.",
      safe: "Jede Task durchläuft drei Agenten: einer baut sie, einer prüft, ob sie der Spezifikation entspricht, einer prüft, ob sie wirklich korrekt ist. Jeder Fehler wird behoben, bevor es weitergeht, und der volle Kontext von dem, was getan wurde und warum, wird am Ende gespeichert.",
      demoKey: "engineering",
    },
    {
      name: "Selbstheilender Fix-Agent",
      trigger: "Nutzer-Feedback, falsche ID oder schlechter Fotozuschnitt",
      does: "Führt die Analyse erneut auf einem stärkeren Modell (Opus) aus, liest den relevanten Code und behebt die Ursache.",
      safe: "Testet den Fix gegen echte, bereits genehmigte Daten, bevor ein PR geöffnet wird, und schickt Marina eine Nachricht mit dem, was passiert ist, was sich geändert hat, und den Testergebnissen.",
      demoKey: "selfHealing",
    },
    {
      name: "Feedback-Triage-Agent",
      trigger: "Neue Nachricht im Team-Feedback-Kanal",
      does: "Liest ein Stück Feedback und wandelt es in eine bewertete, umsetzbare Aufgabe auf dem richtigen Board um.",
      safe: "Prüft zuerst auf eine passende offene Aufgabe, damit dasselbe Problem nie doppelt angelegt wird.",
      demoKey: "feedbackTriage",
    },
    {
      name: "Semantic-Layer-Agent",
      trigger: "Jede Nacht, nach dem Laden der Tagesdaten",
      does: "Prüft das Data Warehouse auf Schemaänderungen, überführt bestätigte Datenanomalien in die semantische Schicht und schlägt Kennzahlen vor, die den Dashboards noch fehlen.",
      safe: "Registriert eine Anomalie erst, wenn ein Mensch die Erklärung auf ihrer Aufgabe bestätigt hat, und wendet selbstständig nur Änderungen an, die ein Feld oder einen Test hinzufügen; alles andere geht an einen Menschen.",
      demoKey: "semanticSync",
    },
  ],
};

// ----------------------------------------------------------------- demos --

const DEMO: Record<Lang, Record<DemoKey, Demo>> = {
  en: {
    pricing: {
      label: "Try me",
      badge: "DEMO · mocked data, for illustration",
      title: "Pricing Review Agent",
      kind: "price",
      before: "Before",
      beforeText: "the model only ever saw the item's photo. No market data, no history, no rules, just a guess from an image.",
      after: "Now",
      afterText: "an LLM agent checks live marketplace data against internal pricing rules before it suggests a price, with guardrails against hallucinated numbers and marketplace bias.",
      toyName: "Vintage robot action figure, 1978",
      toyCond: "Condition: good · original box included",
      runLabel: "Run the agent",
      againLabel: "Run again",
      closeLabel: "Close",
      checking: "Checking marketplaces…",
      steps: [
        { label: "Amazon", detail: "3 active listings (asking price)", price: "$24.99 avg" },
        { label: "eBay", detail: "14 completed sales, last 30 days", price: "$17.40 avg" },
        { label: "Etsy", detail: "2 active listings (asking price)", price: "$21.00 avg" },
      ],
      guardHeading: "Guardrails applied",
      guards: [
        "Weighs confirmed sales over asking price, Amazon's 3 listings haven't sold; eBay's 14 have.",
        "Scores its own confidence against internal rules (source agreement, sample size, price spread) and only escalates to a human when that confidence is low.",
      ],
      finalHeading: "Final price",
      finalPrice: "$18.50",
      finalExplain: "Anchored to eBay's sold range, the only confirmed demand, nudged up slightly for excellent condition and the original box. Not Amazon's higher asking price: too few listings to trust, and it ignores what eBay's actual sales say. Confidence: 92% (threshold: 70%), publishes on its own, no human needed this time.",
    },
    itemReview: {
      label: "Try me",
      badge: "DEMO · mocked data, for illustration",
      title: "Item Review Agent",
      kind: "match",
      before: "Before",
      beforeText: "a seller's photo went live as submitted, stock images, wrong color variants, even photos of a different item slipped through untouched.",
      after: "Now",
      afterText: "an agent compares every submitted photo against identifying details already on file for this item, before anything can publish.",
      toyName: "Listing under review: robot action figure",
      toyCond: "3 candidate photos submitted by the seller",
      runLabel: "Run the agent",
      againLabel: "Run again",
      closeLabel: "Close",
      checking: "Comparing photos…",
      steps: [
        { label: "Photo 1", detail: "Pristine lighting, zero wear, matches the manufacturer's stock catalog image pixel for pixel.", verdict: "Stock photo", ok: false, icon: "stock" },
        { label: "Photo 2", detail: "Shows the same scuff mark and paint chip already on file for this item from a prior inspection.", verdict: "Genuine match", ok: true, icon: "genuine" },
        { label: "Photo 3", detail: "Same model, but the wrong color variant, not the item actually in hand.", verdict: "Wrong item", ok: false, icon: "wrong" },
      ],
      guardHeading: "Guardrails applied",
      guards: [
        "Never defaults to the clearest or best-lit photo, a sharp stock image looks more convincing than a real one, and that's exactly the trap.",
      ],
      finalHeading: "Verdict",
      finalBadge: "Photo 2 is the real item",
      finalExplain: "Only Photo 2 matches identifying details already on file, the scuff mark and paint chip. Photo 1 is a clean stock image; Photo 3 shows the wrong color variant. Both get flagged instead of published.",
    },
    selfHealing: {
      label: "Try me",
      badge: "DEMO · mocked data, for illustration",
      title: "Self-Healing Fix Agent",
      kind: "price",
      before: "Before",
      beforeText: "a wrong identification or a bad photo crop just sat there until someone noticed, fixing it meant finding the file, guessing at a prompt change, and hoping nothing else broke.",
      after: "Now",
      afterText: "user feedback triggers an agent that re-diagnoses the miss on a stronger model, patches the code, and proves the fix on real approved data before anyone sees a PR.",
      toyName: 'Feedback on item #4821: "wrong toy identified"',
      toyCond: "Reported by: warehouse scan · photo had heavy glare",
      runLabel: "Run the agent",
      againLabel: "Run again",
      closeLabel: "Close",
      checking: "Diagnosing and patching…",
      steps: [
        { label: "Re-run on Opus", detail: "Same photo, stronger model, catches what the production model missed.", price: "1984 Transformers figure" },
        { label: "Read the code", detail: "Pulls the identification module's current crop logic and prompt.", price: "crop_module.py" },
        { label: "Patch & test", detail: "Adjusts the crop prompt, replays it against 40 already-approved listings.", price: "97% match (was 82%)" },
      ],
      guardHeading: "Guardrail applied",
      guards: [
        "Only ships if the patch scores higher on every already-approved case, never just the one that got reported.",
      ],
      finalHeading: "Outcome",
      finalBadge: "PR opened, awaiting review",
      finalExplain: "Message to Marina: item #4821 was misidentified because of glare on the box. Re-ran it on Opus, patched the crop prompt, tested against 40 approved listings (97% match, up from 82%), and opened PR #212 for review.",
    },
    engineering: {
      label: "Try me",
      badge: "DEMO · mocked data, for illustration",
      title: "Engineering Agent",
      kind: "price",
      before: "Before",
      beforeText: "a new project meant writing every piece by hand, in whatever order came to mind, with no record of why a decision was made once the chat scrolled away.",
      after: "Now",
      afterText: "I specify the rules and features up front, and the agent builds the monorepo in order, database, backend, then frontend, sprint by sprint, task by task.",
      toyName: 'New project: "Client Portal" (DB + API + Web, one monorepo)',
      toyCond: "Rules & features specified up front · 3 sprints planned",
      runLabel: "Start the project",
      againLabel: "Run again",
      closeLabel: "Close",
      checking: "Running sprints…",
      steps: [
        { label: "Sprint 1, Database", detail: "Builder writes the schema and migrations. Spec-checker confirms it matches the brief. Correctness-checker catches a missing unique index on email, fixed before Sprint 2.", price: "6 tasks · 1 self-correction" },
        { label: "Sprint 2, Backend", detail: "API endpoints built against the finished schema, same build → spec-check → correctness-check loop on every task.", price: "9 tasks · 0 corrections" },
        { label: "Sprint 3, Frontend", detail: "UI built against the finished API, screen by screen.", price: "11 tasks · 2 self-corrections" },
      ],
      guardHeading: "Guardrail applied",
      guards: [
        "Every task runs through three separate agents, one that builds it, one that checks it matches the spec, one that checks it's actually correct, and a failure at either check sends it back before the next task starts.",
      ],
      finalHeading: "Outcome",
      finalBadge: "Project scaffolded, context saved",
      finalExplain: "26 tasks across 3 sprints, built in order: database, then backend, then frontend. 3 of them needed a self-correction loop before passing both checks. The full record of what was built and why is saved at the end, for the next sprint, and for me.",
    },
    feedbackTriage: {
      label: "Try me",
      badge: "DEMO · mocked data, for illustration",
      title: "Feedback Triage Agent",
      kind: "price",
      before: "Before",
      beforeText: "feedback from the team sat in a chat thread until someone remembered to turn it into a task, by which point the context, and sometimes the message itself, was gone.",
      after: "Now",
      afterText: "the agent picks up new feedback as it comes in, reads the full thread for context, and turns it into a rated task on the right board.",
      toyName: 'Feedback: "sorting keeps missing the same brand of board game"',
      toyCond: "Posted in the team feedback channel, with 2 replies",
      runLabel: "Run the agent",
      againLabel: "Run again",
      closeLabel: "Close",
      checking: "Reading the thread…",
      steps: [
        { label: "Read the thread", detail: "Pulls the message and its replies for full context.", price: "3 messages read" },
        { label: "Check for duplicates", detail: "Searches the backlog for a task already covering this.", price: "No match found" },
        { label: "Classify & rate", detail: "Scores urgency and effort against the backlog's own criteria.", price: "P2 · ~2h estimate" },
      ],
      guardHeading: "Guardrail applied",
      guards: [
        "Always checks the backlog for a matching open task first, and updates that one instead of creating a duplicate.",
      ],
      finalHeading: "Outcome",
      finalBadge: "Task created and linked",
      finalExplain: "Opened a new task on the backlog with the right tags, linked back to the original message so the context isn't lost, and left a confirmation reply in the thread.",
    },
    semanticSync: {
      label: "Try me",
      badge: "DEMO · mocked data, for illustration",
      title: "Semantic Layer Agent",
      kind: "price",
      before: "Before",
      beforeText: "the semantic layer drifted from the warehouse underneath it, confirmed data anomalies sat untouched in a task, and missing metrics only surfaced when someone went looking for one that wasn't there.",
      after: "Now",
      afterText: "every night, the agent compares the warehouse schema to yesterday's snapshot, resolves anomalies a person has already confirmed, and checks the dashboards for metrics they don't have yet.",
      toyName: "Nightly run: warehouse schema, anomalies and semantic layer",
      toyCond: "Last synced 24 hours ago · 1 anomaly awaiting resolution",
      runLabel: "Run the agent",
      againLabel: "Run again",
      closeLabel: "Close",
      checking: "Comparing schemas…",
      steps: [
        { label: "Scan schemas", detail: "Compares the warehouse's tables against yesterday's snapshot.", price: "2 new columns found" },
        { label: "Resolve confirmed anomalies", detail: "Takes the confirmed explanation from an anomaly's task and registers it as a record, excluding it from the failing test.", price: "1 anomaly resolved" },
        { label: "Sync semantic layer", detail: "Adds the new fields to the semantic models and updates their tests.", price: "3 models updated" },
        { label: "Suggest new metrics", detail: "Checks the active dashboards for widgets with no matching metric yet.", price: "1 metric proposed" },
      ],
      guardHeading: "Guardrail applied",
      guards: [
        "Only registers an anomaly once a person has confirmed the explanation on its task, and only applies other changes that add a field or a test on its own; anything that would remove or rename an existing metric is flagged to a human instead.",
      ],
      finalHeading: "Outcome",
      finalBadge: "Synced, 1 anomaly resolved, 1 suggestion posted",
      finalExplain: "Posted a summary to the team: the semantic layer is back in sync, the confirmed anomaly is now a structured record excluded from the failing test, 3 models were updated, and one new metric was proposed for a dashboard widget that didn't have one yet.",
    },
  },
  de: {
    pricing: {
      label: "Testen",
      badge: "DEMO · fiktive Daten, nur zur Veranschaulichung",
      title: "Preisprüfungs-Agent",
      kind: "price",
      before: "Vorher",
      beforeText: "das Modell sah nur das Foto des Artikels. Keine Marktdaten, keine Historie, keine Regel, nur ein Rateversuch anhand eines Bildes.",
      after: "Jetzt",
      afterText: "ein LLM-Agent prüft Live-Marktdaten gegen interne Preisregeln, bevor er einen Preis vorschlägt, mit Guardrails gegen halluzinierte Zahlen und Marktplatz-Verzerrungen.",
      toyName: "Vintage-Roboterfigur, 1978",
      toyCond: "Zustand: gut · Originalverpackung inklusive",
      runLabel: "Agent ausführen",
      againLabel: "Erneut ausführen",
      closeLabel: "Schließen",
      checking: "Marktplätze werden geprüft…",
      steps: [
        { label: "Amazon", detail: "3 aktive Angebote (Angebotspreis)", price: "24,99 $ Ø" },
        { label: "eBay", detail: "14 abgeschlossene Verkäufe, letzte 30 Tage", price: "17,40 $ Ø" },
        { label: "Etsy", detail: "2 aktive Angebote (Angebotspreis)", price: "21,00 $ Ø" },
      ],
      guardHeading: "Angewendete Guardrails",
      guards: [
        "Gewichtet bestätigte Verkäufe stärker als Angebotspreise, Amazons 3 Angebote wurden nicht verkauft; eBays 14 schon.",
        "Bewertet die eigene Konfidenz anhand interner Regeln (Quellenübereinstimmung, Stichprobengröße, Preisstreuung) und eskaliert nur dann an einen Menschen, wenn diese Konfidenz niedrig ist.",
      ],
      finalHeading: "Endpreis",
      finalPrice: "18,50 $",
      finalExplain: "Verankert an eBays verkaufter Preisspanne, der einzigen bestätigten Nachfrage, leicht nach oben angepasst für den ausgezeichneten Zustand und die Originalverpackung. Nicht Amazons höherer Angebotspreis: zu wenige Angebote, um ihm zu vertrauen, und er ignoriert, was eBays tatsächliche Verkäufe zeigen. Konfidenz: 92 % (Schwelle: 70 %), veröffentlicht sich diesmal selbst, kein Mensch nötig.",
    },
    itemReview: {
      label: "Testen",
      badge: "DEMO · fiktive Daten, nur zur Veranschaulichung",
      title: "Artikelprüfungs-Agent",
      kind: "match",
      before: "Vorher",
      beforeText: "das Foto eines Verkäufers ging so online, wie es eingereicht wurde, Stockfotos, falsche Farbvarianten, sogar Fotos eines anderen Artikels rutschten unbemerkt durch.",
      after: "Jetzt",
      afterText: "ein Agent vergleicht jedes eingereichte Foto mit bereits hinterlegten Erkennungsmerkmalen dieses Artikels, bevor irgendetwas veröffentlicht werden kann.",
      toyName: "Angebot in Prüfung: Roboterfigur",
      toyCond: "3 Kandidatenfotos vom Verkäufer eingereicht",
      runLabel: "Agent ausführen",
      againLabel: "Erneut ausführen",
      closeLabel: "Schließen",
      checking: "Fotos werden verglichen…",
      steps: [
        { label: "Foto 1", detail: "Makelloses Licht, kein Verschleiß, stimmt pixelgenau mit dem Katalogbild des Herstellers überein.", verdict: "Stockfoto", ok: false, icon: "stock" },
        { label: "Foto 2", detail: "Zeigt denselben Kratzer und Lackabplatzer, die für diesen Artikel bereits bei einer früheren Prüfung erfasst wurden.", verdict: "Echte Übereinstimmung", ok: true, icon: "genuine" },
        { label: "Foto 3", detail: "Gleiches Modell, aber die falsche Farbvariante, nicht der Artikel, der tatsächlich vorliegt.", verdict: "Falscher Artikel", ok: false, icon: "wrong" },
      ],
      guardHeading: "Angewendete Guardrails",
      guards: [
        "Wählt nie standardmäßig das schärfste oder am besten beleuchtete Foto, ein scharfes Stockbild wirkt überzeugender als ein echtes, und genau das ist die Falle.",
      ],
      finalHeading: "Urteil",
      finalBadge: "Foto 2 ist der echte Artikel",
      finalExplain: "Nur Foto 2 stimmt mit den bereits hinterlegten Erkennungsmerkmalen überein, dem Kratzer und dem Lackabplatzer. Foto 1 ist ein sauberes Stockbild; Foto 3 zeigt die falsche Farbvariante. Beide werden markiert statt veröffentlicht.",
    },
    selfHealing: {
      label: "Testen",
      badge: "DEMO · fiktive Daten, nur zur Veranschaulichung",
      title: "Selbstheilender Fix-Agent",
      kind: "price",
      before: "Vorher",
      beforeText: "eine falsche Identifizierung oder ein schlechter Fotozuschnitt blieb einfach liegen, bis es jemand bemerkte, die Behebung bedeutete, die Datei zu finden, eine Prompt-Änderung zu erraten und zu hoffen, dass nichts anderes kaputtging.",
      after: "Jetzt",
      afterText: "Nutzer-Feedback löst einen Agenten aus, der den Fehler auf einem stärkeren Modell neu diagnostiziert, den Code patcht und den Fix an echten, genehmigten Daten belegt, bevor irgendjemand einen PR sieht.",
      toyName: 'Feedback zu Artikel #4821: "falsches Spielzeug identifiziert"',
      toyCond: "Gemeldet von: Lagerscan · Foto hatte starke Reflexion",
      runLabel: "Agent ausführen",
      againLabel: "Erneut ausführen",
      closeLabel: "Schließen",
      checking: "Diagnose und Patch laufen…",
      steps: [
        { label: "Erneut auf Opus", detail: "Gleiches Foto, stärkeres Modell, erkennt, was das Produktionsmodell übersehen hat.", price: "Transformers-Figur von 1984" },
        { label: "Code lesen", detail: "Ruft die aktuelle Zuschnittslogik und den Prompt des Identifizierungsmoduls ab.", price: "crop_module.py" },
        { label: "Patchen & testen", detail: "Passt den Zuschnitt-Prompt an, testet erneut gegen 40 bereits genehmigte Angebote.", price: "97 % Trefferquote (vorher 82 %)" },
      ],
      guardHeading: "Angewendeter Guardrail",
      guards: [
        "Geht nur live, wenn der Patch bei jedem bereits genehmigten Fall besser abschneidet, nie nur bei dem gemeldeten Fall.",
      ],
      finalHeading: "Ergebnis",
      finalBadge: "PR geöffnet, Review ausstehend",
      finalExplain: "Nachricht an Marina: Artikel #4821 wurde wegen Reflexion auf der Verpackung falsch identifiziert. Erneut auf Opus ausgeführt, den Zuschnitt-Prompt gepatcht, gegen 40 genehmigte Angebote getestet (97 % Trefferquote, vorher 82 %), und PR #212 zur Review geöffnet.",
    },
    engineering: {
      label: "Testen",
      badge: "DEMO · fiktive Daten, nur zur Veranschaulichung",
      title: "Engineering-Agent",
      kind: "price",
      before: "Vorher",
      beforeText: "ein neues Projekt bedeutete, jedes Teil von Hand zu schreiben, in welcher Reihenfolge auch immer einem gerade einfiel, ohne Aufzeichnung, warum eine Entscheidung getroffen wurde, sobald der Chat weitergescrollt war.",
      after: "Jetzt",
      afterText: "ich lege die Regeln und Features vorab fest, und der Agent baut das Monorepo in Reihenfolge, Datenbank, Backend, dann Frontend, Sprint für Sprint, Task für Task.",
      toyName: 'Neues Projekt: "Client Portal" (DB + API + Web, ein Monorepo)',
      toyCond: "Regeln & Features vorab festgelegt · 3 Sprints geplant",
      runLabel: "Projekt starten",
      againLabel: "Erneut ausführen",
      closeLabel: "Schließen",
      checking: "Sprints laufen…",
      steps: [
        { label: "Sprint 1, Datenbank", detail: "Der Builder schreibt das Schema und die Migrations. Der Spec-Checker bestätigt, dass es dem Briefing entspricht. Der Korrektheits-Checker findet einen fehlenden eindeutigen Index auf E-Mail, behoben vor Sprint 2.", price: "6 Tasks · 1 Selbstkorrektur" },
        { label: "Sprint 2, Backend", detail: "API-Endpunkte gegen das fertige Schema gebaut, derselbe Build → Spec-Check → Korrektheits-Check-Loop bei jeder Task.", price: "9 Tasks · 0 Korrekturen" },
        { label: "Sprint 3, Frontend", detail: "UI gegen die fertige API gebaut, Bildschirm für Bildschirm.", price: "11 Tasks · 2 Selbstkorrekturen" },
      ],
      guardHeading: "Angewendeter Guardrail",
      guards: [
        "Jede Task durchläuft drei getrennte Agenten, einer baut sie, einer prüft, ob sie der Spezifikation entspricht, einer prüft, ob sie wirklich korrekt ist, und ein Fehler bei einer der beiden Prüfungen schickt sie zurück, bevor die nächste Task beginnt.",
      ],
      finalHeading: "Ergebnis",
      finalBadge: "Projekt aufgesetzt, Kontext gespeichert",
      finalExplain: "26 Tasks über 3 Sprints, in Reihenfolge gebaut: Datenbank, dann Backend, dann Frontend. 3 davon brauchten einen Selbstkorrektur-Loop, bevor sie beide Prüfungen bestanden. Die vollständige Aufzeichnung von dem, was gebaut wurde und warum, wird am Ende gespeichert, für den nächsten Sprint, und für mich.",
    },
    feedbackTriage: {
      label: "Testen",
      badge: "DEMO · fiktive Daten, nur zur Veranschaulichung",
      title: "Feedback-Triage-Agent",
      kind: "price",
      before: "Vorher",
      beforeText: "Feedback vom Team blieb in einem Chat-Thread liegen, bis jemand sich erinnerte, es in eine Aufgabe zu verwandeln, zu diesem Zeitpunkt war der Kontext, manchmal sogar die Nachricht selbst, verloren.",
      after: "Jetzt",
      afterText: "der Agent nimmt neues Feedback auf, sobald es eingeht, liest den ganzen Thread für den Kontext, und wandelt es in eine bewertete Aufgabe auf dem richtigen Board um.",
      toyName: 'Feedback: "Sortierung übersieht immer wieder dieselbe Brettspielmarke"',
      toyCond: "Gepostet im Team-Feedback-Kanal, mit 2 Antworten",
      runLabel: "Agent ausführen",
      againLabel: "Erneut ausführen",
      closeLabel: "Schließen",
      checking: "Thread wird gelesen…",
      steps: [
        { label: "Thread lesen", detail: "Ruft die Nachricht und ihre Antworten für den vollen Kontext ab.", price: "3 Nachrichten gelesen" },
        { label: "Duplikate prüfen", detail: "Durchsucht das Backlog nach einer bereits bestehenden Aufgabe dafür.", price: "Keine Übereinstimmung" },
        { label: "Klassifizieren & bewerten", detail: "Bewertet Dringlichkeit und Aufwand anhand der eigenen Kriterien des Backlogs.", price: "P2 · ~2 Std. geschätzt" },
      ],
      guardHeading: "Angewendeter Guardrail",
      guards: [
        "Prüft immer zuerst das Backlog auf eine passende offene Aufgabe und aktualisiert diese, statt ein Duplikat anzulegen.",
      ],
      finalHeading: "Ergebnis",
      finalBadge: "Aufgabe erstellt und verknüpft",
      finalExplain: "Neue Aufgabe im Backlog mit den richtigen Tags angelegt, zurück zur ursprünglichen Nachricht verlinkt, damit der Kontext nicht verloren geht, und eine Bestätigung im Thread hinterlassen.",
    },
    semanticSync: {
      label: "Testen",
      badge: "DEMO · fiktive Daten, nur zur Veranschaulichung",
      title: "Semantic-Layer-Agent",
      kind: "price",
      before: "Vorher",
      beforeText: "die semantische Schicht driftete vom darunterliegenden Data Warehouse ab, bestätigte Datenanomalien blieben unangetastet in einer Aufgabe liegen, und fehlende Kennzahlen fielen erst auf, wenn jemand nach einer suchte, die es nicht gab.",
      after: "Jetzt",
      afterText: "jede Nacht vergleicht der Agent das Warehouse-Schema mit dem Snapshot von gestern, löst Anomalien auf, die ein Mensch bereits bestätigt hat, und prüft die Dashboards auf Kennzahlen, die ihnen noch fehlen.",
      toyName: "Nächtlicher Lauf: Warehouse-Schema, Anomalien und semantische Schicht",
      toyCond: "Zuletzt vor 24 Stunden synchronisiert · 1 Anomalie wartet auf Lösung",
      runLabel: "Agent ausführen",
      againLabel: "Erneut ausführen",
      closeLabel: "Schließen",
      checking: "Schemas werden verglichen…",
      steps: [
        { label: "Schemas scannen", detail: "Vergleicht die Tabellen des Warehouse mit dem Snapshot von gestern.", price: "2 neue Spalten gefunden" },
        { label: "Bestätigte Anomalien lösen", detail: "Übernimmt die bestätigte Erklärung aus der Aufgabe einer Anomalie und registriert sie als Datensatz, ausgeschlossen vom fehlschlagenden Test.", price: "1 Anomalie gelöst" },
        { label: "Semantische Schicht syncen", detail: "Fügt die neuen Felder zu den semantischen Modellen hinzu und aktualisiert deren Tests.", price: "3 Modelle aktualisiert" },
        { label: "Neue Kennzahlen vorschlagen", detail: "Prüft die aktiven Dashboards auf Widgets ohne passende Kennzahl.", price: "1 Kennzahl vorgeschlagen" },
      ],
      guardHeading: "Angewendeter Guardrail",
      guards: [
        "Registriert eine Anomalie erst, wenn ein Mensch die Erklärung auf ihrer Aufgabe bestätigt hat, und wendet selbstständig sonst nur Änderungen an, die ein Feld oder einen Test hinzufügen; alles, was eine bestehende Kennzahl entfernen oder umbenennen würde, geht an einen Menschen.",
      ],
      finalHeading: "Ergebnis",
      finalBadge: "Synchronisiert, 1 Anomalie gelöst, 1 Vorschlag gepostet",
      finalExplain: "Zusammenfassung ans Team gepostet: die semantische Schicht ist wieder synchron, die bestätigte Anomalie ist jetzt ein strukturierter Datensatz, ausgeschlossen vom fehlschlagenden Test, 3 Modelle wurden aktualisiert, und eine neue Kennzahl wurde für ein Dashboard-Widget vorgeschlagen, das noch keine hatte.",
    },
  },
};

// -------------------------------------------------------------- projects --

const THESIS_PAPER: Paper = {
  title: "Evaluating gender and race biases in automatic facial recognition using deep learning models",
  sections: [
    {
      heading: "Abstract",
      text: "Detection and facial recognition models are already a reality nowadays, but there are reservations about their use. Among these caveats is the low accuracy of recognition and identification of faces of different races and genders, identified as a possible bias in automatic facial recognition. This work proposes using the main models and libraries trained for facial recognition to demonstrate and look for an explanation for the possible existence of these biases. Using facial detector models to identify different races in both genders, the result had the worst performance for the Indian race, the female gender, and the grouping of Black women, Indian women and Indian men. In the facial recognition process, each essential facial feature (mouth, right eye, left eye and nose) was covered in turn to evaluate its influence on the groups with the worst detection performance. In all race and gender groupings, covering the nose reduced accuracy in facial recognition, a general result that could not be used to analyze bias in any one specific class. The studies carried out on how and when the models were trained point to unbalanced, low-diversity training databases as one of the main factors reducing accuracy for these groups.",
    },
    {
      heading: "Conclusion",
      text: "This work set out to evaluate the influence of gender and race bias using facial recognition techniques, first by comparing detector performance for individual identification, then by testing recognition accuracy for each race/gender grouping by covering key facial features. Bias was detected in every grouping tested: for the Indian race, classification error exceeded 50% across all detectors; for gender, women had an error rate far worse than men across detectors; and for combined race-and-gender groups, Black and Indian women and Indian men all showed error rates above 50%. Face classification is a hard task even for humans, and no system reaches a 0% error rate, but error rates should be similar across races and genders, which was not the case here. Covering facial features revealed no single feature with outsized influence on error for the biased groups, though covering the nose reduced accuracy across all groupings, a general effect rather than one specific to a biased class, which matches prior findings that the central region of the face carries the most weight in model decisions. Crucially, none of the detectors or models evaluated were trained on a dataset balanced across gender and race, so none have full knowledge of every race and gender. No model is built with the intent to cause bias, but machine learning can still produce poor results for situations it wasn't trained on. Future work includes training on deliberately unbalanced datasets for other races to confirm this pattern, building a properly labeled and balanced dataset for race, identity and gender, and extending this bias analysis to datasets of people undergoing gender transition.",
    },
  ],
};

const THESIS_PAPER_DE: Paper = {
  title: "Evaluating gender and race biases in automatic facial recognition using deep learning models",
  sections: THESIS_PAPER.sections,
};

const PROJECTS: Record<Lang, Project[]> = {
  en: [
    {
      title: "Bachelor's Thesis",
      logo: "UnB",
      cover: "thesis",
      description: "Evaluating gender and race biases in automatic facial recognition, using deep learning models (MTCNN, DLIB, RetinaFace, FaceNet, VGG-Face) and statistical methods including Bayesian inference and confusion matrices. Built on the models and code base of DeepFace.",
      badges: ["Python", "Deep Learning", "Face Recognition", "Bayesian Inference"],
      paper: THESIS_PAPER,
      baseModel: "https://github.com/serengil/deepface",
    },
    {
      title: "Water Consumption Forecasting (IoT)",
      logo: "GO",
      cover: "forecast",
      live: "In production",
      paperLabel: "See details ↗",
      description: "Hourly water consumption forecasting for IoT smart meters, built and running in production across 1,000+ device-metric series.",
      badges: ["Python", "PyTorch", "fastai", "Time Series", "IoT"],
      github: "https://github.com/marinacsqueiroz/forecasting",
      paper: {
        title: "Water Consumption Forecasting (IoT)",
        sections: [
          {
            heading: "What I built",
            list: [
              "A pipeline that converts noisy, cumulative meter readings into hourly consumption, handling field failures like stuck sensors, counter resets and spikes.",
              "A tabular neural network (fastai/PyTorch) trained per meter, with calendar and holiday features.",
              "Automatic loss-function selection (MAE, MSE, Huber) per meter, picking the best fit for each device.",
              "60-day forecasts with quality monitored at hourly, daily and weekly granularity.",
              "Built and running in production across 1,000+ device-metric series.",
            ],
          },
          { heading: "Stack", badges: ["Python", "PyTorch", "fastai", "Time Series", "IoT"] },
        ],
      },
    },
    {
      title: "Hepatitis Survival Prediction",
      logo: "HS",
      cover: "hepatitis",
      description: "Classification model predicting hepatitis patient survival from 19 clinical variables. Compared Decision Tree and Random Forest (scikit-learn), tuned with GridSearchCV and repeated stratified cross-validation, Random Forest reached 0.88 ROC AUC, with prothrombin time as the most predictive variable.",
      badges: ["Python", "scikit-learn", "Random Forest", "GridSearchCV", "Classification"],
      github: "https://github.com/marinacsqueiroz/DataAnalysisWithTree",
    },
    {
      title: "Agent & Skill Governance",
      logo: "CS",
      imgSrc: "governance",
      description: "Governance for a shared workspace of Claude skills, scheduled agents and project instructions: every item has a declared owner, a tamper-proof CI guard blocks PRs that touch someone else's item, and valid same-owner PRs auto-merge without waiting on review.",
      badges: ["Claude Skills", "GitHub Actions", "PowerShell", "Python", "CI/CD"],
      github: "https://github.com/marinacsqueiroz/claude-skills",
      paperLabel: "See details ↗",
      paper: {
        title: "Agent & Skill Governance",
        sections: [
          {
            heading: "What it is",
            text: "A shared workspace with three areas: skills Claude uses in chat, agents that run on a schedule, and the custom instructions for a Claude project. Every item is a folder with a main file naming its owner, so anyone can add a new skill, agent or project without stepping on someone else's work.",
          },
          {
            heading: "How it works",
            list: [
              "Everyone can create. A new item's creator becomes its owner, declared right in the item's own file, so no one can create something in someone else's name.",
              "Nobody changes what isn't theirs. A CI guard reads the list of changed files through the GitHub API and blocks any PR that touches an item it doesn't own, using a workflow trigger that runs the guard from the protected branch, not from the PR, so a PR can't edit its own guard.",
              "A PR that only touches the owner's own items and passes validation merges itself automatically, no one has to wait on review for routine changes.",
              "The guard has its own regression test, since it's the actual security boundary of the repo, and a branch ruleset blocks force-pushes and requires the checks to pass before anything reaches the main branch.",
            ],
          },
          {
            heading: "Stack",
            badges: ["Claude Skills", "GitHub Actions", "PowerShell", "Python", "CI/CD"],
          },
        ],
      },
    },
    {
      title: "E-commerce Data Platform",
      logo: "DP",
      cover: "ecommerce",
      private: true,
      paperLabel: "See details ↗",
      description: "A medallion architecture built from scratch for a second-hand e-commerce platform, from ingestion to tested, orchestrated transformations.",
      badges: ["dbt", "Supabase Postgres", "Dagster", "Airbyte", "Deno/TypeScript", "Python"],
      paper: {
        title: "E-commerce Data Platform",
        sections: [
          {
            heading: "What I built",
            list: [
              "Designed and implemented a medallion architecture from scratch for a second-hand e-commerce platform.",
              "Built 18 serverless functions (Deno/TypeScript) for incremental ingestion from multiple sources.",
              "Implemented dbt models with automated data quality tests (not_null, unique, expression_is_true) and Slack alerts on failures.",
              "Set up orchestration with Dagster, integrating Airbyte CDC ingestion with the dbt transformations.",
            ],
          },
          { heading: "Stack", badges: ["dbt", "Supabase Postgres", "Dagster", "Airbyte", "Deno/TypeScript", "Python"] },
        ],
      },
    },
    {
      title: "Marktzeit",
      logo: "MK",
      imgSrc: "marktzeit",
      live: "Live",
      paperLabel: "See details ↗",
      description: "A trilingual app for German Christmas markets (filters, map, itinerary lists, invites, reviews and calendar), built with Claude Code as the development agent, following a sprint board in Notion. Each task had 3 stages, build, validate, test as PM/PO, where the agent verified the full flow end to end and I did a final double-check on the live site.",
      badges: ["Next.js", "TypeScript", "Supabase", "Tailwind", "Playwright", "Vercel"],
      liveUrl: "https://christmas-market-pi.vercel.app",
      github: "https://github.com/marinacsqueiroz/christmas-market",
      paper: {
        title: "Marktzeit, German Christmas markets, built by an AI agent",
        sections: [
          {
            heading: "What it is",
            text: 'Marktzeit is a web app to discover, plan and share visits to Christmas markets across Germany. You can filter by state, city and date, see markets on a map, save favorites, build "want to go" lists with a day-by-day itinerary, invite friends, leave reviews, and export the itinerary to Google Calendar. The site is in Portuguese, English and German, with light and dark themes. It was built by Claude Code as a development agent, it wrote the code, ran the tests, and checked every flow like a real user, while I acted as PM/PO: defining scope, doing a second check on the published site, and deciding what shipped. Work was organized on a sprint board in Notion.',
          },
          {
            heading: "How the process worked",
            list: [
              "The Notion board was the source of truth. Every feature was a task with 3 sub-tasks in the same order: 🔨 Build (the agent implements it), ✅ Output validation (the checklist becomes executable checks against Postgres, the browser and the real database), and 🧪 PM/PO test (a business scenario with characters, the agent runs it first, like a real user, and logs the result honestly in Notion).",
              "Reusable skills for each stage (build-task, validate-output, pmpo-test) told the agent how to build, validate and test every task, including rules learned along the way, RLS always on, explicit GRANTs, no secret keys on the frontend, migrations in order.",
              "Short, verifiable cycles: the agent updated status in Notion, made small commits, opened a PR only when asked, and ran CI on every change. Deploys went out by PR and merge, published on Vercel.",
              'A final human double-check: after the agent verified the flow end to end, I repeated the same flow on the published site, catching what an automated environment can\'t see, like the actual map rendering, the WhatsApp link preview, the email landing in the inbox, and real phone use. A task only moved from "In Review" to "Done" after that. This double-check caught real issues the same day: a clipped date field, a cropped WhatsApp preview image, and a request to see the itinerary by week, month and year.',
            ],
          },
          {
            heading: "What shipped (6 sprints)",
            list: [
              "Supabase (Postgres) database with row-level security (RLS), API functions and invites; notification emails via Edge Functions.",
              "Next.js (React, Tailwind) frontend in Portuguese, English and German, with light/dark theme, a Christmas look and accessibility built in.",
              "Login, profile and account deletion; catalog search and listing with URL-driven filters, also built and validated by the agent; market detail pages with Berlin time, map and Open Graph previews.",
              "Interactive map with clustering; favorites; lists with a day-by-day itinerary and week/month/year calendar views.",
              "Sharing with roles (owner, editor, viewer); public and private reviews; .ics feed and Google Calendar export.",
            ],
          },
          {
            heading: "Quality & testing",
            list: [
              "101 unit tests and database checks with RLS on every sprint.",
              "14 end-to-end Playwright suites (about 1,500 checks per run, 3 consecutive runs with no failures), with accessibility audits (axe) on 20 routes in both themes, and a 100 Lighthouse accessibility score.",
              "CI on GitHub Actions: types, tests, build and database validation against a temporary Postgres instance.",
              "When a test fails, the report keeps a screenshot, the screen's text and a Playwright trace.",
            ],
          },
          {
            heading: "What I learned",
            text: "An AI agent does more with process than with loose prompts. What made the difference was the task board with mandatory validation, automated tests on every delivery, and honesty about what couldn't be verified. Splitting roles helped too: the agent runs the full, repeatable check, and the person does one final, focused double-check on what only shows up in the real product, so the person doesn't have to find the problems, just confirm the flow works the way they want.",
          },
          { heading: "Stack", badges: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Postgres", "RLS", "Edge Functions", "Vercel", "Playwright", "Vitest", "GitHub Actions", "Notion", "Claude Code"] },
        ],
      },
    },
    {
      title: "Agent Dashboard",
      logo: "AD",
      cover: "dashboard",
      private: true,
      paperLabel: "See details ↗",
      description: "A single dashboard that rolls up what all 18 agents did, what's still running fine, and what needs a person's attention first, with a chat straight into any specific finding.",
      badges: ["Notion", "Slack", "Claude", "Artifacts"],
      paper: {
        title: "Agent Dashboard",
        sections: [
          {
            heading: "What it is",
            text: "A live dashboard that answers one question every morning: of 18 agents running daily, what actually needs me? It filters by agent type, shows each agent's last run and open findings, and puts every new finding in one of two queues, resolved automatically or waiting for a person, ranked by severity so the most urgent is always on top.",
          },
          {
            heading: "How it works",
            list: [
              "An agent refreshes it every morning by querying every other agent's own findings log, so the dashboard is never more than a day stale.",
              "Each finding carries a severity and a status (needs attention, in progress, monitoring, resolved), so the view can answer \"what's actually on fire\" instead of just listing everything.",
              "Every finding links to a chat with the specific agent that raised it, so following up means asking a question, not digging through logs.",
              "The dashboard itself only reads and summarizes; it never resolves a finding or changes anything on its own.",
            ],
          },
          { heading: "Stack", badges: ["Notion", "Slack", "Claude", "Artifacts"] },
        ],
      },
    },
  ],
  de: [
    {
      title: "Bachelorarbeit",
      logo: "UnB",
      cover: "thesis",
      description: "Bewertung von Geschlechter- und Rassenverzerrungen bei automatischer Gesichtserkennung mit Deep-Learning-Modellen (MTCNN, DLIB, RetinaFace, FaceNet, VGG-Face) und statistischen Methoden wie Bayes'scher Inferenz und Konfusionsmatrizen. Aufgebaut auf den Modellen und der Codebasis von DeepFace.",
      badges: ["Python", "Deep Learning", "Gesichtserkennung", "Bayes'sche Inferenz"],
      paper: THESIS_PAPER_DE,
      baseModel: "https://github.com/serengil/deepface",
    },
    {
      title: "Wasserverbrauchsprognose (IoT)",
      logo: "GO",
      cover: "forecast",
      live: "In Produktion",
      paperLabel: "Details ansehen ↗",
      description: "Stündliche Wasserverbrauchsprognose für IoT-Smart-Meter, entwickelt und in Produktion über 1.000+ Geräte-Metrik-Reihen.",
      badges: ["Python", "PyTorch", "fastai", "Zeitreihen", "IoT"],
      github: "https://github.com/marinacsqueiroz/forecasting",
      paper: {
        title: "Wasserverbrauchsprognose (IoT)",
        sections: [
          {
            heading: "Was ich gebaut habe",
            list: [
              "Eine Pipeline, die verrauschte, kumulative Zählerstände in stündlichen Verbrauch umwandelt und Feldausfälle wie festsitzende Sensoren, Zählerrücksetzungen und Ausreißer behandelt.",
              "Ein tabellarisches neuronales Netz (fastai/PyTorch), pro Zähler trainiert, mit Kalender- und Feiertagsmerkmalen.",
              "Automatische Auswahl der Verlustfunktion (MAE, MSE, Huber) pro Zähler, die jeweils beste für jedes Gerät.",
              "60-Tage-Prognosen mit Qualitätsüberwachung auf stündlicher, täglicher und wöchentlicher Ebene.",
              "In Produktion über 1.000+ Geräte-Metrik-Reihen.",
            ],
          },
          { heading: "Stack", badges: ["Python", "PyTorch", "fastai", "Zeitreihen", "IoT"] },
        ],
      },
    },
    {
      title: "Hepatitis-Überlebensprognose",
      logo: "HS",
      cover: "hepatitis",
      description: "Klassifikationsmodell zur Vorhersage des Überlebens von Hepatitis-Patient:innen anhand von 19 klinischen Variablen. Verglich Decision Tree und Random Forest (scikit-learn), mit Hyperparameter-Tuning via GridSearchCV und wiederholter stratifizierter Kreuzvalidierung. Der Random Forest erreichte 0,88 ROC AUC, wobei die Prothrombinzeit die wichtigste Vorhersagevariable war.",
      badges: ["Python", "scikit-learn", "Random Forest", "GridSearchCV", "Klassifikation"],
      github: "https://github.com/marinacsqueiroz/DataAnalysisWithTree",
    },
    {
      title: "Agenten- & Skill-Governance",
      logo: "CS",
      imgSrc: "governance",
      description: "Governance für einen gemeinsamen Workspace aus Claude Skills, geplanten Agenten und Projekt-Instruktionen: jedes Element hat eine:n festgelegte:n Besitzer:in, ein manipulationssicherer CI-Guard blockiert PRs, die ein fremdes Element berühren, und gültige PRs vom eigenen Besitzer werden ohne Wartezeit auf Review automatisch gemergt.",
      badges: ["Claude Skills", "GitHub Actions", "PowerShell", "Python", "CI/CD"],
      github: "https://github.com/marinacsqueiroz/claude-skills",
      paperLabel: "Details ansehen ↗",
      paper: {
        title: "Agenten- & Skill-Governance",
        sections: [
          {
            heading: "Was es ist",
            text: "Ein gemeinsamer Workspace mit drei Bereichen: Skills, die Claude im Chat nutzt, Agenten, die nach Zeitplan laufen, und die individuellen Instruktionen für ein Claude-Projekt. Jedes Element ist ein Ordner mit einer Hauptdatei, die seine:n Besitzer:in nennt, sodass jede:r eine neue Skill, einen Agenten oder ein Projekt hinzufügen kann, ohne jemand anderem ins Gehege zu kommen.",
          },
          {
            heading: "Wie es funktioniert",
            list: [
              "Jede:r kann erstellen. Wer ein neues Element anlegt, wird dessen Besitzer:in, direkt in der eigenen Datei des Elements festgelegt, sodass niemand etwas im Namen einer anderen Person anlegen kann.",
              "Niemand ändert, was nicht ihm oder ihr gehört. Ein CI-Guard liest die Liste der geänderten Dateien über die GitHub-API und blockiert jeden PR, der ein Element berührt, das er nicht besitzt, über einen Workflow-Trigger, der den Guard vom geschützten Branch aus ausführt, nicht aus dem PR, sodass ein PR nicht seinen eigenen Guard verändern kann.",
              "Ein PR, der nur die eigenen Elemente berührt und die Validierung besteht, merged sich selbst automatisch, niemand muss für Routineänderungen auf ein Review warten.",
              "Der Guard hat einen eigenen Regressionstest, da er die eigentliche Sicherheitsgrenze des Repos ist, und ein Branch-Ruleset blockiert Force-Pushes und verlangt bestandene Checks, bevor etwas den Main-Branch erreicht.",
            ],
          },
          {
            heading: "Stack",
            badges: ["Claude Skills", "GitHub Actions", "PowerShell", "Python", "CI/CD"],
          },
        ],
      },
    },
    {
      title: "E-Commerce-Datenplattform",
      logo: "DP",
      cover: "ecommerce",
      private: true,
      paperLabel: "Details ansehen ↗",
      description: "Eine von Grund auf gebaute Medallion-Architektur für eine Second-Hand-E-Commerce-Plattform, von der Ingestion bis zu getesteten, orchestrierten Transformationen.",
      badges: ["dbt", "Supabase Postgres", "Dagster", "Airbyte", "Deno/TypeScript", "Python"],
      paper: {
        title: "E-Commerce-Datenplattform",
        sections: [
          {
            heading: "Was ich gebaut habe",
            list: [
              "Entwarf und implementierte eine Medallion-Architektur von Grund auf für eine Second-Hand-E-Commerce-Plattform.",
              "Entwickelte 18 Serverless-Funktionen (Deno/TypeScript) für die inkrementelle Ingestion aus mehreren Quellen.",
              "Implementierte dbt-Modelle mit automatisierten Datenqualitätstests (not_null, unique, expression_is_true) und Slack-Benachrichtigungen bei Fehlern.",
              "Richtete Orchestrierung mit Dagster ein, die Airbyte-CDC-Ingestion mit den dbt-Transformationen integriert.",
            ],
          },
          { heading: "Stack", badges: ["dbt", "Supabase Postgres", "Dagster", "Airbyte", "Deno/TypeScript", "Python"] },
        ],
      },
    },
    {
      title: "Marktzeit",
      logo: "MK",
      imgSrc: "marktzeit",
      live: "Live",
      paperLabel: "Details ansehen ↗",
      description: "Eine dreisprachige App für deutsche Weihnachtsmärkte (Filter, Karte, Reiseplan-Listen, Einladungen, Bewertungen und Kalender), gebaut mit Claude Code als Entwicklungsagent, nach einem Sprint-Board in Notion. Jede Task hatte 3 Stufen, bauen, validieren, als PM/PO testen, wobei der Agent den kompletten Ablauf Ende-zu-Ende prüfte und ich einen finalen Doppelcheck auf der veröffentlichten Seite machte.",
      badges: ["Next.js", "TypeScript", "Supabase", "Tailwind", "Playwright", "Vercel"],
      liveUrl: "https://christmas-market-pi.vercel.app",
      github: "https://github.com/marinacsqueiroz/christmas-market",
      paper: {
        title: "Marktzeit, deutsche Weihnachtsmärkte, gebaut von einem KI-Agenten",
        sections: [
          {
            heading: "Zusammenfassung",
            text: 'Marktzeit ist eine Web-App, um Besuche auf deutschen Weihnachtsmärkten zu entdecken, zu planen und zu teilen. Man kann nach Bundesland, Stadt und Datum filtern, Märkte auf der Karte sehen, Favoriten speichern, "Möchte ich besuchen"-Listen mit Tag-für-Tag-Reiseplan erstellen, Freunde einladen, bewerten und den Reiseplan in den Google Kalender exportieren. Die Seite ist auf Portugiesisch, Englisch und Deutsch, mit hellem und dunklem Theme. Sie wurde von künstlicher Intelligenz gebaut: Claude Code schrieb als Entwicklungsagent den Code, führte die Tests aus und prüfte jeden Ablauf wie ein echter Nutzer. Ich agierte als PM/PO: legte fest, was ich wollte, machte eine zweite Prüfung auf der veröffentlichten Seite und entschied, was live ging. Die Arbeit war auf einem Sprint-Board in Notion organisiert.',
          },
          {
            heading: "Wie der Prozess funktionierte",
            list: [
              "Das Notion-Board war die Quelle der Wahrheit. Jedes Feature war eine Task mit drei Sub-Tasks, immer in derselben Reihenfolge: 🔨 Bau (der Agent implementiert), ✅ Output-Validierung (die Checkliste wird zu ausführbaren Prüfungen gegen Postgres, den Browser und die echte Datenbank) und 🧪 PM/PO-Test (ein Geschäftsszenario mit Figuren, der Agent führt es zuerst selbst aus, wie ein echter Nutzer, und protokolliert das Ergebnis ehrlich in Notion).",
              "Wiederverwendbare Agent-Skills für jede Phase (task-bauen, output-validieren, pmpo-test) sagten dem Agenten, wie er jede Task bauen, validieren und testen sollte, einschließlich unterwegs gelernter Regeln (RLS immer aktiv, explizite GRANTs, keine geheimen Schlüssel im Frontend, Migrations in Reihenfolge).",
              "Kurze, überprüfbare Zyklen: der Agent aktualisierte den Status in Notion, machte kleine Commits, öffnete einen PR nur auf Anfrage und führte CI bei jeder Änderung aus. Deployments per PR und Merge, veröffentlicht auf Vercel.",
              'Finaler Doppelcheck durch mich: nachdem der Agent den Ablauf bereits Ende-zu-Ende geprüft hatte, wiederholte ich denselben Ablauf auf der veröffentlichten Seite, und erfasste, was eine automatisierte Umgebung nicht sieht, wie die tatsächliche Kartendarstellung, die WhatsApp-Link-Vorschau, die E-Mail im Posteingang und die echte Nutzung auf dem Handy. Erst danach wechselte die Task von "In Review" zu "Done". Dieser Check führte noch am selben Tag zu echten Anpassungen: ein abgeschnittenes Datumsfeld, ein beschnittenes Vorschaubild bei WhatsApp, und der Wunsch, den Reiseplan nach Woche, Monat und Jahr zu sehen.',
            ],
          },
          {
            heading: "Was geliefert wurde (6 Sprints)",
            list: [
              "Supabase-Datenbank (Postgres) mit Row-Level Security (RLS), API-Funktionen und Einladungen; Benachrichtigungs-E-Mails über Edge Functions.",
              "Next.js-Frontend (React, Tailwind) auf Portugiesisch, Englisch und Deutsch, mit hellem/dunklem Theme, weihnachtlichem Look und eingebauter Barrierefreiheit.",
              "Login, Profil und Kontolöschung; Katalogsuche und Auflistung mit URL-gesteuerten Filtern, ebenfalls vom Agenten gebaut und validiert; Marktdetailseiten mit Berliner Zeit, Karte und Open-Graph-Vorschauen.",
              "Interaktive Karte mit Clustering; Favoriten; Listen mit Tag-für-Tag-Reiseplan und Kalenderansichten nach Woche/Monat/Jahr.",
              "Teilen mit Rollen (Besitzerin, Bearbeiter:in, Betrachter:in); öffentliche und private Bewertungen; .ics-Feed und Google-Kalender-Export.",
            ],
          },
          {
            heading: "Qualität & Tests",
            list: [
              "101 Unit-Tests und Datenbankprüfungen mit RLS bei jedem Sprint.",
              "14 End-to-End-Playwright-Suiten (etwa 1.500 Prüfungen pro Durchlauf, 3 aufeinanderfolgende Durchläufe ohne Fehler), mit Barrierefreiheitsprüfungen (axe) auf 20 Routen in beiden Themes und einem Lighthouse-Barrierefreiheitswert von 100.",
              "CI auf GitHub Actions: Typen, Tests, Build und Datenbankvalidierung gegen eine temporäre Postgres-Instanz.",
              "Wenn ein Test fehlschlägt, bewahrt der Bericht einen Screenshot, den Bildschirmtext und einen Playwright-Trace auf.",
            ],
          },
          {
            heading: "Was ich gelernt habe",
            text: "Ein KI-Agent bringt mit Prozess mehr als mit losen Prompts. Den Unterschied machte das Task-Board mit verpflichtender Validierung, automatisierten Tests bei jeder Auslieferung und Ehrlichkeit darüber, was nicht überprüft werden konnte. Die Rollenteilung half ebenfalls: der Agent macht die vollständige, wiederholbare Prüfung, und die Person macht einen letzten, fokussierten Doppelcheck auf das, was sich nur im echten Produkt zeigt, so muss die Person die Probleme nicht finden, sondern nur bestätigen, dass der Ablauf so funktioniert, wie sie es will.",
          },
          { heading: "Stack", badges: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Postgres", "RLS", "Edge Functions", "Vercel", "Playwright", "Vitest", "GitHub Actions", "Notion", "Claude Code"] },
        ],
      },
    },
    {
      title: "Agenten-Dashboard",
      logo: "AD",
      cover: "dashboard",
      private: true,
      paperLabel: "Details ansehen ↗",
      description: "Ein einziges Dashboard, das zusammenfasst, was alle 18 Agenten getan haben, was fehlerfrei läuft und was zuerst die Aufmerksamkeit einer Person braucht, mit Chat direkt in jeden einzelnen Befund.",
      badges: ["Notion", "Slack", "Claude", "Artifacts"],
      paper: {
        title: "Agenten-Dashboard",
        sections: [
          {
            heading: "Was es ist",
            text: "Ein lebendiges Dashboard, das jeden Morgen eine Frage beantwortet: von 18 täglich laufenden Agenten, was braucht mich wirklich? Es filtert nach Agententyp, zeigt den letzten Lauf und offene Befunde jedes Agenten, und ordnet jeden neuen Befund einer von zwei Warteschlangen zu, automatisch gelöst oder wartet auf eine Person, sortiert nach Dringlichkeit, sodass der dringendste immer oben steht.",
          },
          {
            heading: "Wie es funktioniert",
            list: [
              "Ein Agent aktualisiert es jeden Morgen, indem er das eigene Befundprotokoll jedes anderen Agenten abfragt, sodass das Dashboard nie älter als einen Tag ist.",
              "Jeder Befund trägt eine Dringlichkeit und einen Status (braucht Aufmerksamkeit, in Bearbeitung, wird beobachtet, gelöst), damit die Ansicht beantwortet, was wirklich brennt, statt nur alles aufzulisten.",
              "Jeder Befund verlinkt zum Chat mit dem konkreten Agenten, der ihn gemeldet hat, sodass eine Nachfrage bedeutet, eine Frage zu stellen, statt Logs zu durchsuchen.",
              "Das Dashboard selbst liest nur und fasst zusammen, es löst oder ändert nie selbstständig etwas.",
            ],
          },
          { heading: "Stack", badges: ["Notion", "Slack", "Claude", "Artifacts"] },
        ],
      },
    },
  ],
};

// ---------------------------------------------------------------- content --

const content: Record<Lang, SiteContent> = {
  en: {
    nav: { about: "About", agents: "Agents", projects: "Projects", contact: "Contact" },
    about: {
      heading: "About",
      bio: [
        "Engineer in Berlin with 4+ years building AI and automation that teams actually use. I build the data layer from scratch and the applications with agents on top of it, and figure out the right way to do it with the people involved: how the data should flow, what the agents should do, where a human decides, and how we know it works. I work in Python and SQL, from the first conversation with the people who run a process to production and daily use, and I train people to adopt what I build.",
        "I care about AI that's measurable and trustworthy: a test set built from confirmed cases, a human approving what matters, and a clear trace of why a decision was made. Every tool I build comes with a guide others can follow. I started as a junior data scientist, grew into leading data, backend and frontend work, and now own problems end to end, working close to the people who benefit.",
      ],
      focusLabel: "What I Bring to the Team",
      focus: [
        { title: "AI agents and workflows", body: "Designing agents that run in production, with a human approving what matters." },
        { title: "Reliability and evaluation", body: "Tests, tracing and monitoring that keep AI measurable, traceable and trustworthy." },
        { title: "Data foundations", body: "Connecting sources, organizing data and defining the numbers, so every team decides from the same facts." },
        { title: "Process design and adoption", body: "Mapping how work really happens, redesigning it, writing guides and training people until it is used." },
      ],
    },
    hero: {
      eyebrow: "DATA & AI ENGINEER · BERLIN, GERMANY",
      titleLine1: "Data, agents",
      titleLine2: "and",
      titleAccent: "the right way to build them.",
      lede: "I design data architecture, build AI agents that run in production, and ship the pipelines that save teams real time and money, then stay until they work.",
      roleTag: "Data & AI Engineer",
      cta: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
      facts: {
        location: "Based in Berlin",
        items: [
          { label: "Experience", value: "4+ years in data engineering & AI agents" },
          { label: "Languages", value: "Portuguese (native) · English (fluent) · German (basic)" },
          { label: "Work permit", value: "EU Blue Card" },
        ],
      },
    },
    agents: {
      countLabel: "agents in daily production",
      heading: "Agents in production",
      intro: "I take ownership of the agent layer, built from scratch: each one has a single job, a safeguard, a human somewhere in the loop, its own tools through MCP servers I built, and database access controlled with OAuth.",
      flowHeading: "How they all work",
      flowSteps: [
        { label: "Trigger", detail: "A Slack message, a Notion task, or a schedule." },
        { label: "Read context", detail: "Pulls whatever thread, record or history it needs." },
        { label: "Do the work", detail: "Research, a fix, or a written answer." },
        { label: "Write back", detail: "A task, a PR, or a message, with its reasoning." },
        { label: "Human in the loop", detail: "Reviews or approves anything that matters." },
      ],
      examplesHeading: "A few, in detail",
    },
    impact: {
      heading: "What I can do for your company",
      items: [
        { value: "50% faster", label: "Agents your team uses, with a human approving what matters." },
        { value: "+70% confidence", label: "Tested and traced AI you can measure and trust." },
        { value: "100% connected", label: "One integrated company, deciding from the same facts." },
        { value: "75% faster", label: "Processes redesigned right, with guides anyone can follow." },
        { value: "90% fewer delays", label: "Problems traced to the cause and fixed before they cost you." },
      ],
    },
    projects: {
      heading: "Projects",
      intro: "Academic and personal work that shaped how I think about data, fairness and forecasting.",
      openPdf: "Open PDF",
      openPaper: "Read abstract ↗",
      openGithub: "GitHub",
      baseModel: "Base model",
      privateNote: "Private code",
      visitSite: "Visit site",
    },
    stack: {
      heading: "Tools & Technical Skills",
      groups: [
        { label: "Languages & AI", items: ["Python", "TypeScript", "LangGraph", "MCP", "OpenAI / Claude / Hugging Face APIs"] },
        { label: "Data", items: ["SQL", "dbt", "PostgreSQL (Supabase)", "Airbyte", "ETL/ELT"] },
        { label: "Backend & cloud", items: ["Flask", "FastAPI", "GCP Cloud Run", "Azure Functions", "Vercel", "n8n", "GitHub Actions"] },
        { label: "Frontend & ops", items: ["React", "Claude Code", "Linux (SSH, cron, pm2)", "Git"] },
      ],
      education: {
        heading: "Education",
        degree: "B.Eng. in Mechatronics, Robotics and Control and Automation Engineering",
        school: "Universidade de Brasília (UnB)",
        dates: "Feb 2016 – Sep 2022",
        note: "Degree recognized in Anabin (Germany).",
      },
      languages: { heading: "Languages", items: "Portuguese (native) · English (fluent) · German (basic)" },
    },
    footer: { heading: "Contact", cta: "Open to data engineering and AI agent roles.", location: "Berlin, Germany", rights: "Marina Lucchesi" },
  },
  de: {
    nav: { about: "Über mich", agents: "Agenten", projects: "Projekte", contact: "Kontakt" },
    about: {
      heading: "Über mich",
      bio: [
        "Ingenieurin in Berlin mit über 4 Jahren Erfahrung im Aufbau von KI und Automatisierung, die Teams wirklich nutzen. Ich baue die Datenschicht von Grund auf und die Anwendungen mit Agenten darauf und finde zusammen mit den Beteiligten den richtigen Weg: wie die Daten fließen sollen, was die Agenten tun sollen, wo ein Mensch entscheidet und woher wir wissen, dass es funktioniert. Ich arbeite mit Python und SQL, vom ersten Gespräch mit denjenigen, die einen Prozess betreiben, bis zur Produktion und täglichen Nutzung, und schule die Menschen darin, das von mir Gebaute zu übernehmen.",
        "Mir ist messbare und vertrauenswürdige KI wichtig: ein aus bestätigten Fällen aufgebautes Testset, ein Mensch, der das Wichtige genehmigt, und eine klare Spur, warum eine Entscheidung getroffen wurde. Jedes Tool, das ich baue, kommt mit einer Anleitung, der andere folgen können. Ich begann als Junior-Data-Scientist, wuchs in die Leitung von Daten-, Backend- und Frontend-Arbeit hinein, und übernehme heute Probleme Ende-zu-Ende, nah an denen, die davon profitieren.",
      ],
      focusLabel: "Was ich dem Team bringe",
      focus: [
        { title: "KI-Agenten und Arbeitsabläufe", body: "Ich entwerfe Agenten, die in Produktion laufen, mit einem Menschen, der das Wichtige genehmigt." },
        { title: "Zuverlässigkeit und Evaluation", body: "Tests, Tracing und Monitoring, die KI messbar, nachvollziehbar und vertrauenswürdig halten." },
        { title: "Datenfundament", body: "Ich verbinde Quellen, organisiere die Daten und definiere die Kennzahlen, damit jedes Team aus denselben Fakten entscheidet." },
        { title: "Prozessdesign und Akzeptanz", body: "Ich erfasse, wie die Arbeit wirklich abläuft, gestalte sie neu, schreibe Anleitungen und schule Menschen, bis es echte Nutzung wird." },
      ],
    },
    hero: {
      eyebrow: "DATA & AI ENGINEER · BERLIN, DEUTSCHLAND",
      titleLine1: "Daten, Agenten",
      titleLine2: "und",
      titleAccent: "der richtige Weg, sie zu bauen.",
      lede: "Ich entwerfe Datenarchitektur, baue KI-Agenten, die in Produktion laufen, und liefere die Pipelines, die Teams echte Zeit und Geld sparen, und bleibe, bis sie funktionieren.",
      roleTag: "Data & AI Engineer",
      cta: { email: "E-Mail", linkedin: "LinkedIn", github: "GitHub" },
      facts: {
        location: "Ansässig in Berlin",
        items: [
          { label: "Erfahrung", value: "Über 4 Jahre in Data Engineering und KI-Agenten" },
          { label: "Sprachen", value: "Portugiesisch (Muttersprache) · Englisch (fließend) · Deutsch (Grundkenntnisse)" },
          { label: "Arbeitserlaubnis", value: "EU Blue Card" },
        ],
      },
    },
    agents: {
      countLabel: "Agenten in täglicher Produktion",
      heading: "Agenten in Produktion",
      intro: "Ich übernehme die Verantwortung für die Agentenschicht, von Grund auf gebaut: jeder mit einer einzigen Aufgabe, einer Sicherheitsvorkehrung, einem Menschen irgendwo im Loop, eigenen Tools über von mir selbst gebaute MCP-Server, und Datenbankzugriff, der über OAuth kontrolliert wird.",
      flowHeading: "So funktionieren sie alle",
      flowSteps: [
        { label: "Auslöser", detail: "Eine Slack-Nachricht, eine Notion-Aufgabe oder ein Zeitplan." },
        { label: "Kontext lesen", detail: "Holt sich den Thread, den Datensatz oder die Historie, die es braucht." },
        { label: "Arbeit erledigen", detail: "Recherche, ein Fix, oder eine geschriebene Antwort." },
        { label: "Zurückschreiben", detail: "Eine Aufgabe, ein PR, oder eine Nachricht, mit der Begründung." },
        { label: "Mensch im Loop", detail: "Prüft oder genehmigt alles, was zählt." },
      ],
      examplesHeading: "Ein paar davon, im Detail",
    },
    impact: {
      heading: "Was ich für Ihr Unternehmen tun kann",
      items: [
        { value: "50 % schneller", label: "Agenten, die Ihr Team nutzt, mit einem Menschen, der das Wichtige genehmigt." },
        { value: "+70 % Vertrauen", label: "Getestete und nachvollziehbare KI, der man vertrauen kann." },
        { value: "100 % vernetzt", label: "Ein integriertes Unternehmen, das aus denselben Fakten entscheidet." },
        { value: "75 % schneller", label: "Richtig neu gestaltete Prozesse, mit Anleitungen, denen jeder folgt." },
        { value: "90 % weniger Verzögerungen", label: "Probleme bis zur Ursache zurückverfolgt und behoben, bevor sie teuer werden." },
      ],
    },
    projects: {
      heading: "Projekte",
      intro: "Akademische und persönliche Arbeiten, die meine Denkweise über Daten, Fairness und Prognosen geprägt haben.",
      openPdf: "PDF öffnen",
      openPaper: "Abstract lesen ↗",
      openGithub: "GitHub",
      baseModel: "Basismodell",
      privateNote: "Privater Code",
      visitSite: "Seite besuchen",
    },
    stack: {
      heading: "Tools & technische Fähigkeiten",
      groups: [
        { label: "Sprachen & KI", items: ["Python", "TypeScript", "LangGraph", "MCP", "OpenAI / Claude / Hugging Face APIs"] },
        { label: "Daten", items: ["SQL", "dbt", "PostgreSQL (Supabase)", "Airbyte", "ETL/ELT"] },
        { label: "Backend & Cloud", items: ["Flask", "FastAPI", "GCP Cloud Run", "Azure Functions", "Vercel", "n8n", "GitHub Actions"] },
        { label: "Frontend & Betrieb", items: ["React", "Claude Code", "Linux (SSH, cron, pm2)", "Git"] },
      ],
      education: {
        heading: "Ausbildung",
        degree: "B.Eng. in Mechatronik, Robotik sowie Steuerungs- und Automatisierungstechnik",
        school: "Universidade de Brasília (UnB)",
        dates: "Feb. 2016 – Sep. 2022",
        note: "Abschluss bei Anabin (Deutschland) anerkannt.",
      },
      languages: { heading: "Sprachen", items: "Portugiesisch (Muttersprache) · Englisch (fließend) · Deutsch (Grundkenntnisse)" },
    },
    footer: { heading: "Kontakt", cta: "Offen für Rollen in Data Engineering und KI-Agenten.", location: "Berlin, Deutschland", rights: "Marina Lucchesi" },
  },
};

export const EMAIL = "marinacslucchesi@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/marinacslucchesi/";
export const GITHUB = "https://github.com/marinacsqueiroz";

export function getContent(lang: Lang): SiteContent {
  return content[lang];
}

export function getAgents(lang: Lang): Agent[] {
  return AGENTS[lang];
}

export function getDemo(lang: Lang, key: DemoKey): Demo {
  return DEMO[lang][key];
}

export function getProjects(lang: Lang): Project[] {
  return PROJECTS[lang];
}
