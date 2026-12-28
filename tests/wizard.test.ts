import { describe, expect, it } from "vitest";
import { EMPTY_WIZARD, LAST_STEP, WIZARD_STEPS, stepIndexOfField, validateWizardStep } from "@/lib/wizard";

const contact = { ...EMPTY_WIZARD, name: "Anna", phone: "333 1234567", consent_privacy: true };

describe("wizard", () => {
  it("chiede i dati personali solo nell'ultimo step", () => {
    expect(WIZARD_STEPS[LAST_STEP].key).toBe("contact");
    expect(stepIndexOfField("phone")).toBe(LAST_STEP);
    expect(stepIndexOfField("consent_privacy")).toBe(LAST_STEP);
  });

  it("riporta allo step giusto un errore del server", () => {
    expect(WIZARD_STEPS[stepIndexOfField("postal_code")].key).toBe("contact");
    expect(WIZARD_STEPS[stepIndexOfField("budget_range")].key).toBe("contact");
    expect(stepIndexOfField("inesistente")).toBe(-1);
  });

  it("i dettagli sono sempre facoltativi", () => {
    expect(validateWizardStep("contact", contact)).toEqual({});
  });

  it("il modulo standard ha tre schermate e tutte le domande obbligatorie", () => {
    expect(WIZARD_STEPS.map((s) => s.key)).toEqual(["service", "work", "contact"]);
    expect(Object.keys(validateWizardStep("work", EMPTY_WIZARD))).toEqual(["property_type", "square_meters", "timeline"]);
    expect(validateWizardStep("contact", { ...contact, city: "" })).toHaveProperty("city");
  });

  it("richiede il consenso privacy per inviare", () => {
    expect(validateWizardStep("contact", { ...contact, consent_privacy: false })).toHaveProperty("consent_privacy");
    expect(validateWizardStep("contact", contact)).toEqual({});
  });

  it("valida il telefono come il server", () => {
    expect(validateWizardStep("contact", { ...contact, phone: "123" })).toHaveProperty("phone");
    expect(validateWizardStep("contact", { ...contact, phone: "+39 090 123456" })).toEqual({});
  });

  it("l'email è sempre facoltativa ma, se c'è, deve essere valida", () => {
    expect(validateWizardStep("contact", { ...contact, email: "" })).toEqual({});
    expect(validateWizardStep("contact", { ...contact, email: "non-valida" })).toHaveProperty("email");
    expect(validateWizardStep("contact", { ...contact, email: "a@b.it" })).toEqual({});
  });

  it("controlla il CAP solo se indicato", () => {
    expect(validateWizardStep("contact", { ...contact, postal_code: "981" })).toHaveProperty("postal_code");
    expect(validateWizardStep("contact", contact)).toEqual({});
  });
});
