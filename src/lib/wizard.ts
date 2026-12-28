import { normalizePhone } from "./phone";
import { isFunerary, isSpecialistLine } from "@/config/specialist";

export type WizardData = {
  service: string;
  property_type: string;
  square_meters: string;
  timeline: string;
  budget_range: string;
  city: string;
  postal_code: string;
  zone: string;
  name: string;
  phone: string;
  whatsapp_different: boolean;
  whatsapp: string;
  email: string;
  preferred_contact: string;
  description: string;
  consent_privacy: boolean;
  consent_marketing: boolean;
  website: string; // honeypot
  // Solo servizi specialistici
  object_type: string;
  material: string;
  condition: string;
  intervention: string;
  item_size: string;
  movable: string;
  cemetery: string;
  access: string;
};

export const EMPTY_WIZARD: WizardData = {
  service: "",
  property_type: "",
  square_meters: "",
  timeline: "",
  budget_range: "",
  city: "Messina",
  postal_code: "",
  zone: "",
  name: "",
  phone: "",
  whatsapp_different: false,
  whatsapp: "",
  email: "",
  preferred_contact: "phone",
  description: "",
  consent_privacy: false,
  consent_marketing: false,
  website: "",
  object_type: "",
  material: "",
  condition: "",
  intervention: "",
  item_size: "",
  movable: "",
  cemetery: "",
  access: "",
};

export type WizardStepKey = "service" | "work" | "contact" | "object" | "material" | "condition" | "intervention" | "dimensions";
export type WizardStep = { key: WizardStepKey; title: string };

/**
 * Tre schermate (due arrivando da una landing): il lavoro, tre scelte rapide e i contatti.
 * Zona, foto, note, budget ed email restano, ma facoltativi, nell'ultima schermata.
 */
export const WIZARD_STEPS: WizardStep[] = [
  { key: "service", title: "Che lavoro devi fare?" },
  { key: "work", title: "Tre scelte rapide" },
  { key: "contact", title: "Come possiamo ricontattarti?" },
];

/** Restauro e pulizia specialistica: si chiede l'oggetto, non l'immobile; le scelte restano con un tocco. */
export const SPECIALIST_STEPS: WizardStep[] = [
  { key: "service", title: "Che lavoro devi fare?" },
  { key: "object", title: "Che cosa va trattato?" },
  { key: "material", title: "Di che materiale è?" },
  { key: "condition", title: "Com'è adesso?" },
  { key: "intervention", title: "Che cosa serve?" },
  { key: "dimensions", title: "Quanto è grande?" },
  { key: "contact", title: "Come possiamo ricontattarti?" },
];

type WorkLabel = "property" | "size" | "timeline" | "city";
const WORK_LABELS: Record<WorkLabel, string> = {
  property: "Che tipo di immobile è?",
  size: "Quanto è grande l'area dei lavori?",
  timeline: "A che punto è il progetto?",
  city: "Comune",
};
/** Domande adattate per i servizi che usano il percorso normale ma non sono lavori edili. */
const LABEL_OVERRIDES: Partial<Record<string, Partial<Record<WorkLabel, string>>>> = {
  traslochi: { size: "Quanto è grande la casa da traslocare?", city: "Comune da cui parte il trasloco" },
  "sgomberi-smaltimento": { size: "Quanto è grande lo spazio da sgomberare?" },
  giardinaggio: { property: "Dove si trova il giardino?", size: "Quanto è grande il giardino?" },
};
export function workLabel(service: string, key: WorkLabel): string {
  return LABEL_OVERRIDES[service]?.[key] ?? WORK_LABELS[key];
}

export function stepsFor(service: string): WizardStep[] {
  if (isSpecialistLine(service)) return SPECIALIST_STEPS;
  return WIZARD_STEPS;
}

/** Il passo dei contatti è l'ultimo in entrambi i percorsi. */
export const LAST_STEP = WIZARD_STEPS.length - 1;

/** Campi facoltativi dell'ultima schermata, dentro il riquadro richiudibile. */
export const OPTIONAL_FIELDS = ["postal_code", "zone", "cemetery", "access", "budget_range", "description", "email"];

const STEP_FIELDS: Record<WizardStepKey, string[]> = {
  service: ["service"],
  work: ["property_type", "square_meters", "timeline"],
  contact: ["name", "phone", "city", "whatsapp", "preferred_contact", "consent_privacy", "consent_marketing", ...OPTIONAL_FIELDS],
  object: ["object_type", "object"],
  material: ["material"],
  condition: ["condition"],
  intervention: ["intervention"],
  dimensions: ["item_size", "size", "movable", "timeline"],
};

/** Indice dello step che contiene il campo (per tornare sull'errore segnalato dal server). */
export function stepIndexOfField(field: string, service = ""): number {
  return stepsFor(service).findIndex((s) => STEP_FIELDS[s.key].includes(field));
}

/** Nomi dei campi del server (dettagli specialistici) → campi del modulo, per evidenziare l'errore giusto. */
export const SERVER_FIELD_ALIASES: Record<string, string> = { object: "object_type", size: "item_size" };

export function validateWizardStep(key: WizardStepKey, d: WizardData): Record<string, string> {
  const e: Record<string, string> = {};
  if (key === "service" && !d.service) e.service = "Scegli il tipo di lavoro";
  if (key === "work") {
    if (!d.property_type) e.property_type = "Scegli una voce (anche «Altro»)";
    if (!d.square_meters) e.square_meters = "Scegli una dimensione (anche «Non lo so»)";
  }
  if (key === "object" && !d.object_type) e.object_type = "Scegli che cosa va trattato";
  if (key === "material" && !d.material) e.material = "Scegli il materiale (anche «Non lo so»)";
  if (key === "condition" && !d.condition) e.condition = "Indica com'è adesso (anche «Non lo so»)";
  if (key === "intervention" && !d.intervention) e.intervention = "Scegli che cosa serve (anche «Non lo so»)";
  if (key === "dimensions") {
    if (!d.item_size) e.item_size = "Scegli una dimensione (anche «Non lo so»)";
    if (!d.movable) e.movable = "Indica se si può spostare (anche «Non lo so»)";
  }
  if ((key === "work" || key === "dimensions") && !d.timeline) e.timeline = "Scegli lo stato del progetto";
  if (key === "contact") {
    if (d.name.trim().length < 2) e.name = "Indica il tuo nome";
    if (!normalizePhone(d.phone)) e.phone = "Inserisci un numero valido, es. 333 1234567";
    if (d.city.trim().length < 2) e.city = "Indica il comune";
    if (d.whatsapp_different && !normalizePhone(d.whatsapp)) e.whatsapp = "Inserisci un numero WhatsApp valido";
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "Controlla l'indirizzo email";
    if (d.postal_code && !/^\d{5}$/.test(d.postal_code.trim())) e.postal_code = "Il CAP ha 5 cifre";
    if (isFunerary(d.service, d.object_type) && d.cemetery.length > 120) e.cemetery = "Massimo 120 caratteri";
    if (!d.consent_privacy) e.consent_privacy = "Per inviare la richiesta serve questa conferma";
  }
  return e;
}
