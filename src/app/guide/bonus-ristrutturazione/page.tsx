import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/ContentPage";
import { ConversionBlock } from "@/components/ConversionBlock";
import { ProseBreak } from "@/components/ProseBreak";
import { media } from "@/config/media";

const path = "/guide/bonus-ristrutturazione/";
const title = "Bonus ristrutturazione 2027: aliquote, limiti e cosa cambia";
const description = "Bonus ristrutturazione 2027: 50% sull'abitazione principale, 36% negli altri casi. Limiti, ecobonus, sismabonus e mobili dopo la legge di Bilancio 2027.";
const updated = "2027-01-01";
export const metadata = pageMetadata({ title: "Bonus ristrutturazione 2027: aliquote", description, path, ogType: "article" });

const faqs = [
  { q: "Qual è l'aliquota del bonus ristrutturazione nel 2027?", a: "Per le spese sostenute nel 2027 la detrazione è del 50% per l'abitazione principale, se paga il proprietario o il titolare di un diritto reale di godimento, e del 36% negli altri casi. Il limite di spesa è di 96.000 euro per unità immobiliare e la detrazione si divide in 10 quote annuali." },
  { q: "Cosa è cambiato rispetto al 2026?", a: "Per le ristrutturazioni aliquote e limite restano uguali: la legge di Bilancio 2027 (L. 30 dicembre 2026, n. 242) ha evitato la riduzione al 36% e al 30% che era già prevista. Cambiano invece l'ecobonus, che ha un limite unico di 96.000 euro per unità immobiliare, e il bonus mobili, che non cita più gli elettrodomestici." },
  { q: "Il bonus mobili esiste ancora nel 2027?", a: "Sì: 50% su un massimo di 5.000 euro, in 10 quote annuali, per arredare l'immobile ristrutturato. I lavori devono essere iniziati dal 1° gennaio dell'anno precedente a quello dell'acquisto: per i mobili comprati nel 2027, dal 1° gennaio 2026." },
  { q: "La sostituzione della caldaia è detraibile?", a: "No, se si installa una caldaia unica alimentata a combustibili fossili: è esclusa sia dall'ecobonus sia dalla detrazione per il recupero edilizio." },
];

const Src = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

export default function BonusGuide() {
  return (
    <>
    <ContentPage title={title} description={description} path={path} article={{ updated }} faqs={faqs}
      crumbs={[{ name: "Home", path: "/" }, { name: "Guide", path: "/guide/" }, { name: "Bonus ristrutturazione", path }]}
      intro={<p><strong>In breve:</strong> anche nel 2027 le principali detrazioni per la casa valgono il 50% sull&apos;abitazione principale e il 36% negli altri casi. Lo conferma la legge di Bilancio 2027, in vigore dal 1° gennaio. Verifica sempre i requisiti con il tuo commercialista.</p>}>
      <p className="text-sm">Dati riscontrati su fonti ufficiali alla data di aggiornamento. Le norme fiscali cambiano spesso: controlla le fonti linkate prima di decidere.</p>

      <h2>Riepilogo 2027</h2>
      <table>
        <thead><tr><th>Agevolazione</th><th>Abitazione principale</th><th>Altri casi</th><th>Limite</th></tr></thead>
        <tbody>
          <tr><td>Bonus ristrutturazioni (recupero edilizio)</td><td>50%</td><td>36%</td><td>96.000 € per unità, 10 rate</td></tr>
          <tr><td>Ecobonus (riqualificazione energetica)</td><td>50%</td><td>36%</td><td>96.000 € per unità; parti comuni: 40.000 € per il numero di unità</td></tr>
          <tr><td>Sismabonus (zone sismiche 1, 2 e 3)</td><td>50%</td><td>36%</td><td>96.000 € per unità</td></tr>
          <tr><td>Bonus mobili</td><td colSpan={2}>50% (collegato a lavori iniziati dal 1/1/2026)</td><td>5.000 €</td></tr>
        </tbody>
      </table>
      <p>
        Il 50% spetta per l&apos;abitazione principale quando la spesa è sostenuta dal proprietario o dal titolare di un diritto reale
        di godimento. Le caldaie uniche alimentate a combustibili fossili restano escluse, sia dall&apos;ecobonus sia dalla detrazione per il recupero edilizio.
        Messina è in zona sismica 1, quindi il sismabonus può riguardare gli edifici della città: lo verifica un tecnico.
      </p>

      <h2>Cosa cambia rispetto al 2026</h2>
      <ul>
        <li><strong>Ristrutturazioni e sismabonus:</strong> stesse aliquote e stesso limite del 2026. Senza la nuova legge sarebbero scese al 36% e al 30%.</li>
        <li><strong>Ecobonus:</strong> un limite unico di 96.000 euro per unità immobiliare al posto dei limiti diversi per tipo di intervento.</li>
        <li><strong>Mobili:</strong> confermato il 50% su 5.000 euro, ma la norma non cita più gli elettrodomestici. Per quelli ad alta efficienza la legge rifinanzia un contributo a parte.</li>
      </ul>

      <h2>Se hai pagato nel 2026</h2>
      <p>
        Per le persone fisiche conta di norma la data del pagamento. Le spese pagate nel 2026 seguono le regole del 2026: 50% sull&apos;abitazione
        principale e 36% negli altri casi, con il limite di 96.000 euro per il recupero edilizio. Se il cantiere è a cavallo dei due anni,
        fai controllare al commercialista come dividere le spese e il limite.
      </p>

      <ProseBreak img={media.materia} insight="Il bonus si perde spesso sulle carte, non sui lavori." />
      <h2>Cosa serve in pratica</h2>
      <ul>
        <li>Pagamenti con bonifico &quot;parlante&quot; quando richiesto dalla normativa.</li>
        <li>Fatture intestate a chi detrae, con descrizione dei lavori.</li>
        <li>Il titolo edilizio corretto (se necessario: vedi <Link href="/guide/cila-quando-serve/">CILA: quando serve</Link>).</li>
        <li>Per gli interventi di risparmio energetico, la comunicazione all&apos;ENEA nei termini previsti.</li>
      </ul>

      <h2>Fonti ufficiali</h2>
      <ul>
        <li><Src href="https://www.gazzettaufficiale.it/do/gazzetta/downloadPdf?dataPubblicazioneGazzetta=20261230&edizione=0&estensione=pdf&numeroGazzetta=302&numeroSupplemento=48&progressivo=0&tipoSerie=SG&tipoSupplemento=SO">Legge 30 dicembre 2026, n. 242 (Legge di Bilancio 2027), art. 1, commi 19 e 20 – Gazzetta Ufficiale n. 302, S.O. n. 48</Src></li>
        <li><Src href="https://www.agenziaentrate.gov.it/portale/documents/d/guest/ristrutturazioni_edilizie_le_agevolazioni_fiscali-1">Agenzia delle Entrate – Ristrutturazioni edilizie: le agevolazioni fiscali (guida, febbraio 2026)</Src></li>
        <li><Src href="https://www.agenziaentrate.gov.it/portale/aree-tematiche/casa/agevolazioni/bonus-mobili-ed-elettrodomestici">Agenzia delle Entrate – Bonus mobili ed elettrodomestici</Src></li>
        <li><Src href="https://ance.it/wp-content/uploads/allegati/guida_dell'Ance_bonus_edilizi_2026_novit%C3%A0_e_conferme_ALL1.pdf">ANCE – Bonus edilizi 2026, novità e conferme (limite del sismabonus)</Src></li>
        <li><Src href="https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Riqualificazione_energetica.pdf">Agenzia delle Entrate – Riqualificazione energetica (guida)</Src></li>
        <li><Src href="https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2025-12-30;199~art1!vig=">Legge 30 dicembre 2025, n. 199 (Legge di Bilancio 2026), art. 1, comma 22</Src></li>
      </ul>
      <p className="text-sm">Questa guida ha carattere informativo e non costituisce consulenza fiscale.</p>

      <h2>Domande frequenti</h2>
      {faqs.map((f) => (
        <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>
      ))}
    </ContentPage>
    <ConversionBlock location="guide_bonus" title="Prima i lavori, *poi le detrazioni*." img={media.ombra} />
    </>
  );
}
