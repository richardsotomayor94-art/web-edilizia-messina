import Image from "next/image";
import type { Metadata } from "next";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { pageMetadata } from "@/lib/seo";
import { ContactShortcuts } from "@/components/ContactShortcuts";
import { LeadWizard } from "@/components/LeadWizard";
import { ServiceMotif } from "@/components/service/Motif";

export const metadata: Metadata = pageMetadata({
  title: "Richiedi un preventivo a Messina",
  description: "Descrivi il lavoro in pochi passaggi: ti mettiamo in contatto con un'impresa locale specializzata, con partita IVA e fattura. Gratis e senza impegno.",
  path: "/preventivo/",
  noindex: true, // pagina funzionale: non deve competere con le landing
});

// «Barra di fiducia» del proprietario (2026-11-14)
const reassurance = [
  { t: "Richiesta gratuita e senza impegno", d: "Paghi solo il lavoro, se accetti il preventivo." },
  { t: "Solo imprese con partita IVA e fattura", d: "Anche per poter usare le detrazioni fiscali quando spettano." },
  { t: "Specializzate nel lavoro richiesto", d: `Con squadre e attrezzature proprie, a ${site.city} e provincia.` },
  { t: "Preventivo prima di qualsiasi intervento", d: "Lo fa il nostro referente a Messina dopo il sopralluogo. Decidi tu se procedere." },
];

export default async function PreventivoPage(props: PageProps<"/preventivo">) {
  const sp = await props.searchParams;
  const servizio = typeof sp.servizio === "string" ? sp.servizio : undefined;
  return (
    <div className="grid lg:min-h-[calc(100svh-4.25rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <aside aria-label="Cosa aspettarti" className="on-dark relative isolate order-last overflow-hidden bg-ink p-6 text-paper lg:order-first lg:flex lg:flex-col lg:justify-end lg:p-14">
        <div className="absolute inset-0 -z-10 hidden lg:block">
          <Image src={media.progetto.src} alt="" fill sizes="45vw" className="object-cover opacity-30" />
        </div>
        <ServiceMotif name="plan" className="preventivo-motif hidden text-cotto-light lg:block" />
        <p className="hidden font-display text-[clamp(3rem,5vw,5rem)] leading-[0.98] tracking-[-0.02em] lg:block">
          Il tuo progetto, <em>una volta sola</em>.
        </p>
        <dl className="grid gap-4 sm:grid-cols-2 lg:mt-10">
          {reassurance.map((x) => (
            <div key={x.t} className="border-t border-paper/25 pt-2.5">
              <dt className="font-semibold">{x.t}</dt>
              <dd className="mt-0.5 text-sm text-paper/75">{x.d}</dd>
            </div>
          ))}
        </dl>
      </aside>
      <div className="g-travertino seam-ruler relative lg:px-[clamp(2rem,5vw,6rem)] lg:py-14">
        <div className="mx-auto w-full max-w-2xl px-4 pb-8 pt-5 lg:p-0">
          <h1 className="t-h1 !text-[clamp(2.6rem,4.6vw,4.25rem)]">Richiedi un <em>preventivo</em></h1>
          <p className="mt-1 text-ink-soft">Poche domande, gratis e senza impegno.</p>
          <ContactShortcuts location="preventivo" className="mt-1" />
          <div className="mt-4">
            <LeadWizard initialService={servizio} turnstileSiteKey={site.turnstileSiteKey} demo={site.demoMode} />
          </div>
        </div>
      </div>
    </div>
  );
}
