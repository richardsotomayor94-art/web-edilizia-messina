import Link from "next/link";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/ContentPage";
import { HowItWorks, STEP_COUNT } from "@/components/HowItWorks";
import { ConversionBlock } from "@/components/ConversionBlock";
import { media } from "@/config/media";

const title = "Come funziona: dalla richiesta al preventivo";
const description = "Ci racconti il lavoro e ti mettiamo in contatto con un'impresa locale specializzata, con partita IVA e fattura. Gratis e senza impegno.";
const path = "/come-funziona/";

export const metadata = pageMetadata({ title: "Come funziona: richiesta e preventivo", description, path });

const faqs = [
  { q: "Chi mi contatterà?", a: "Una sola persona: il nostro referente a Messina, che fa il sopralluogo e il preventivo e coordina le imprese specializzate in quel lavoro. Se per quel settore non abbiamo un'impresa, la cerchiamo noi; se non la troviamo, te lo diciamo chiaramente." },
  { q: "Serve un sopralluogo prima di un preventivo?", a: "Per un preventivo affidabile sì: solo vedendo l'immobile si valutano impianti, massetti, accessi e condizioni reali. Una cifra data senza sopralluogo è una stima. Lo fa il nostro referente: chiedigli prima se è gratuito." },
  { q: "Chi può fare un sopralluogo per una ristrutturazione a Messina?", a: "Da noi lo fa il nostro referente a Messina. Se servono pratiche edilizie o interventi sulle strutture, serve anche un tecnico abilitato." },
  { q: "Devo pagare per inviare una richiesta?", a: "No. Inviare una richiesta è gratuito e senza impegno. Paghi solo il lavoro, se accetti il preventivo." },
  { q: "Con chi firmo il contratto per i lavori?", a: "Con l'impresa che esegue i lavori. Noi non eseguiamo direttamente i lavori e non siamo parte del contratto d'appalto." },
  { q: "Posso annullare la richiesta?", a: "Sì. Scrivici in qualsiasi momento e chiederemo di non contattarti più; puoi anche chiedere la cancellazione dei tuoi dati." },
];

export default function ComeFunzionaPage() {
  return (
    <>
      <ContentPage
        unnumbered
        title={title}
        description={description}
        path={path}
        crumbs={[{ name: "Home", path: "/" }, { name: "Come funziona", path }]}
        intro={<p>{site.name} è un servizio di contatto gratuito tra chi ha bisogno di un lavoro in casa a {site.city} e imprese locali specializzate. Ecco cosa succede quando invii una richiesta.{site.demoMode && " Questa è una versione dimostrativa: le richieste non sono ancora attive."}</p>}
        faqs={faqs}
      >
        <h2>I {STEP_COUNT} passaggi</h2>
        <div className="not-prose">
          <HowItWorks compact />
        </div>

        <h2>1. Ci scrivi</h2>
        <p>
          Con il modulo ci dici che lavoro ti serve, dove e, se puoi, ci mandi una foto. Il modulo guidato ti chiede anche
          l&apos;immobile, la metratura e le tempistiche. Foto e planimetrie sono conservate in uno spazio riservato, non pubblico.
        </p>
        <h2>2. Ti chiama il referente</h2>
        <p>
          Il nostro referente a Messina legge la tua richiesta, ti chiama e individua le imprese specializzate in quel tipo di
          lavoro nella tua zona. I dati sono trattati come previsto dall&apos;
          <Link href="/privacy/">informativa privacy</Link>. Se per quel settore non abbiamo un&apos;impresa, la cerchiamo noi per
          te; se non la troviamo, te lo diciamo chiaramente.
        </p>
        <h2>3. Sopralluogo e preventivo</h2>
        <p>
          Il referente viene a vedere il lavoro, ti fa il preventivo e coordina le imprese specializzate. Decidi tu se procedere,
          oppure di non accettare. Lavori, fattura e garanzia sono delle imprese che li eseguono.
        </p>

        <h2>Chi fa cosa</h2>
        <p>
          Per te la richiesta è gratuita e non ti obbliga a nulla. {site.name} non esegue direttamente i lavori: sopralluogo e
          preventivo li fa il nostro referente a Messina; esecuzione, fattura e garanzie sono delle imprese che eseguono il lavoro.
        </p>
        <p>
          Vuoi sapere con quali imprese lavoriamo? Leggi <Link href="/come-selezioniamo-i-professionisti/">come selezioniamo le imprese</Link>.
        </p>

        <h2>Domande frequenti</h2>
        <ul>
          {faqs.map((f) => (
            <li key={f.q}>
              <strong>{f.q}</strong> {f.a}
            </li>
          ))}
        </ul>
      </ContentPage>
      <ConversionBlock location="come_funziona" title="Raccontaci il *lavoro*." img={media.ombra} />
    </>
  );
}
