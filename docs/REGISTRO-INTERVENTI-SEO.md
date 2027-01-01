# Registro interventi SEO

Un blocco per ciascuna modifica reale. Stato: **preparato** = nel branch, non pubblicato; **verificato** = test e lint passano; **pubblicato** = in produzione; **osservato** = visto nei motori (Search Console, Bing o SERP).

## 2026-11-19 · branch `seo/audit-2026-11`
| ID | Modifica | File | Scelta | Stato | Come tornare indietro |
|---|---|---|---|---|---|
| R1 | `/contatti/`: title «Contatti e richiesta preventivo a Messina» (58 caratteri con marchio) e description di circa 140 caratteri, senza promettere canali non configurati | `src/app/contatti/page.tsx` | correggere | preparato, verificato (test e lint) | `git revert` del commit |
| R2 | Description di cucina (146) e imbianchino (155) accorciate; nuovo test: max 160 caratteri per le landing indicizzabili | `src/config/services.ts`, `tests/seo-config.test.ts` | correggere | preparato, verificato | `git revert` |
| R3 | Documenti: audit, mappa servizi, piano 90 giorni, registro, stato | `docs/` | creare | preparato | eliminare i file |

Nessuna modifica a `lastmod` (le correzioni non cambiano il contenuto sostanziale), né a URL, sitemap, robots, dati strutturati o modulo.

Non pubblicato, non osservato nei motori. `next build` non eseguito qui (vedi AUDIT P3): lo eseguirà l'anteprima Vercel della PR.

## R4 · 20/11/2026 · Regola "nessun prezzo" e pubblicazione

Regola del titolare registrata nei documenti; piano contenuti aggiornato (guide sui criteri di preventivo, senza cifre). PR #1 pubblicata su `rebuild/master-2026-11` per autorizzazione del titolare.

## R6 · 14/12/2026 · Contatto diretto visibile (telefono e WhatsApp)

- Problema: il numero era configurato in produzione ma compariva solo nel piè di pagina, in `/contatti/`, nella barra mobile e nelle landing; accanto al pulsante «Richiedi un preventivo» dell'intestazione e dell'apertura della home non c'era nessun canale rapido.
- Modifica: pulsanti «Chiama» e «WhatsApp» nell'intestazione (desktop e menu mobile) e riga «Preferisci parlarne?» nell'apertura della home. Compaiono solo se telefono e WhatsApp sono configurati; con recapiti di prova mostrano l'avviso, come prima. Nessun numero scritto nel codice. File: `src/app/layout.tsx`, `src/components/Header.tsx`, `src/components/home/Hero.tsx`.
- Stato: preparato, verificato (`vitest` 235/235, `eslint` 0 errori). Non pubblicato. Da controllare nell'anteprima Vercel (aspetto della barra con i due pulsanti).
- Sitemap di produzione letta il 14/12: 32 URL (comprende gli 8 servizi specialistici attivati il 04/12; `sgomberi-smaltimento` resta fuori). `lastmod` delle landing specialistiche: 15-16/11, da riallineare solo se il contenuto cambia.
- IndexNow: non inviato (la rete dell'ambiente di lavoro non raggiunge il dominio). Da lanciare dopo il deploy: `node scripts/indexnow.mjs https://www.messinacasa360.it e251e6386007e2883fd65d5ad7cecfd5`.


## R7 · 14/12/2026 · Referente unico a Messina (testi pubblici)

- Decisione del titolare (14/12): il preventivo lo fa sempre una sola persona di riferimento a Messina (quella del telefono pubblicato), che fa il sopralluogo e coordina le imprese; le imprese eseguono i lavori ed emettono fattura.
- Modifica: «una sola impresa specializzata» → «un unico referente a Messina» in home (H1, FAQ, descrizione), «Come funziona», «Chi siamo», pagina di ringraziamento, modulo (barra di fiducia), `llms.txt`, dati strutturati (`Organization`), immagine social, FAQ delle landing e dei servizi specialistici, modelli di messaggio. «Non facciamo preventivi» e «non fa sopralluoghi» rimossi: ora è falso.
- Non toccato (richiede revisione legale e conferma del titolare): `privacy`, `termini`, `cookie`, testo di consenso del modulo (`LeadWizard`), «Diventa partner» e «Come selezioniamo i professionisti» (dicono ancora «una sola impresa» per richiesta, coerente con l'assegnazione di un'impresa), logica admin e database (`MAX_PARTNERS_PER_LEAD = 1`).
- Da chiarire: chi firma il contratto d'appalto (ora il sito dice: l'impresa che esegue i lavori; MessinaCasa360 non è parte del contratto) e se il referente agisce a nome proprio o di un'azienda.
- Stato: preparato, verificato (`vitest` 235/235, `eslint` 0 errori). Non pubblicato.

## R8 · 28/12/2026 · Link interni guide → landing, indice guide, tre FAQ

- Evidenza (Search Console 14-28/12, 15 giorni, dati parziali): 545 impressioni, 7 clic, posizione media per pagina quasi sempre 8-50. Per «ristrutturazione casa a messina», «ristrutturazioni appartamenti a messina» e simili Google mostra `/guide/` (pos. 20-27), non `/ristrutturazioni-messina/`. Le guide su costi e scelta dell'impresa non avevano link testuali alle landing.
- Modifiche: title, H1 e description di `/guide/` senza la query commerciale; link testuali da quattro guide e dall'indice verso `/ristrutturazioni-messina/`, `/ristrutturazione-bagno-messina/` e `/ristrutturazione-cucina-messina/`; FAQ su posa di grandi formati (17 impr., pos. 12), bagno e cucina insieme (14 impr., pos. 17), posa del cappotto (9 impr., pos. 13).
- Rimosse dalla guida bagno le cifre di terzi e il link a Cronoshare e Money.it (regola «nessun prezzo», R4).
- Correzione: R6 (pulsanti Chiama e WhatsApp) risultava pubblicato, ma il deploy del 14/12 era solo un'anteprima. In produzione fino al 28/12 c'era il commit `72143da` del 04/12. **Il merge su `rebuild/master-2026-11` non pubblica da solo: serve un deploy con target production e un controllo di `data-dpl-id` sul sito.**
- Verificato: `vitest` 236/236, `eslint` 0 errori.

## R9 · 28/12/2026 · Conversione: avviso cookie, modulo in tre schermate, contatti diretti

- Richiesta del titolare: più contatti dalle visite. Osservato in produzione a 375 px: l'avviso cookie copriva «Richiedi un preventivo» nella prima schermata di home, landing e modulo.
- Avviso cookie: compare dopo lo scorrimento e mai su `/preventivo/`. Finché non c'è una scelta Google Analytics resta spento; «Rifiuta» e «Accetta» hanno lo stesso peso.
- Modulo: da 7 a 3 schermate (2 da una landing); servizi specialistici da 10 a 7. Nessun campo eliminato: zona, CAP, foto, note, budget ed email sono in un riquadro facoltativo. API, database, consenso e antispam invariati.
- Barra mobile: «Chiama», «WhatsApp» e «Preventivo» con testo. Telefono e WhatsApp anche in `/preventivo/`.
- In GA4 `quote_step` ora ha i passi `service`, `work`, `contact`: non confrontare con i numeri precedenti.
- Verificato: `vitest` 237/237, `eslint` 0 errori, percorso mobile completo in locale con invio simulato.

## R10 · 01/01/2027 · Query reali nelle pagine e guida bonus 2027

- Metodo (consigliato dal titolare, due video): per ogni pagina si prendono le query di Search Console ordinate per impressioni, con la posizione, e si cerca nel testo il punto in cui rispondere. Solo query pertinenti e con una risposta utile: nessun elenco di parole chiave.
- Title e H1 allineati alle query: ristrutturazione casa e appartamenti, rifacimento facciate, impermeabilizzazioni, cartongessista, posa cappotto termico.
- FAQ nuove: ristrutturazione completa della casa; impianto elettrico senza rompere i muri; elettricista a Messina; cosa fa un cartongessista; quali impermeabilizzazioni; rasatura del cappotto; manutenzione delle tombe.
- Guida bonus: aggiornata alla L. 30/12/2026 n. 242 (G.U. n. 302, S.O. 48), art. 1 commi 19 e 20, letta nel PDF della Gazzetta. URL senza anno `/guide/bonus-ristrutturazione/`, con 301 dalla versione 2026 (0 impressioni nel periodo).
- Verificato: `vitest` 238/238, `eslint` 0 errori.
