# Stato lavoro SEO — 2026-11-19

## Completato (preparato e verificato, non pubblicato)
- Audit del repository e del sito: `AUDIT-SEO-2026-11-19.md`.
- Mappa servizio → keyword → intento → URL → azione: `MAPPA-SEO-SERVIZI.csv`.
- Correzione di `/contatti/` e di due description; test aggiunto (`REGISTRO-INTERVENTI-SEO.md`, R1-R2).
- Controlli: `vitest` 235/235, `eslint` 0 errori (5 avvisi preesistenti), `tsc` senza errori reali (solo tipi delle immagini non generati).

## Non eseguito, con motivo
- `next build`: Google Fonts risponde 403 dal proxy di questo ambiente. Lo farà l'anteprima Vercel.
- Controllo in Search Console e Bing: nessun accesso da qui.
- Pubblicazione, IndexNow, indicizzazione: richiedono l'approvazione della PR.

## Bloccato in attesa del titolare
1. Esportazione settimanale di Search Console (Pagine e Query) o accesso autorizzato.
2. Intervalli di costo dai partner e foto di lavori reali con consenso.
3. Schede dei professionisti per attivare i 9 servizi in preparazione.
4. Dati legali del titolare e recapiti, se la raccolta richieste in produzione è ancora bloccata (da verificare).

## Prossime tre priorità
1. Approvare la PR di bozza e lasciare che l'anteprima Vercel esegua la build.
2. Rapporto GSC a 15 giorni (circa 3-4 dicembre 2026).
3. Aggiornare la guida bonus appena la legge di Bilancio 2027 sia in Gazzetta Ufficiale.

## Automazione
Attività programmata settimanale (lunedì mattina, ora di Madrid): clona il repository, rilegge questo stato, rifà l'audit tecnico (build non possibile: usa test e lettura delle pagine pubbliche), controlla le fonti fiscali e normative, cerca novità sulla concorrenza, applica solo modifiche piccole, reversibili e documentate nel registro, e apre una pull request di bozza. **Non fa merge né deploy**: la decisione di pubblicare resta del titolare. Costo: nessuno aggiuntivo oltre al piano Claude esistente; non usa servizi a pagamento.

## Autorizzazione e regole del titolare (20/11/2026)

- Nessun prezzo, intervallo €/mq o tabella di costo sul sito; non è un dato da chiedere ai partner.
- Autorizzati: merge su `rebuild/master-2026-11` e deploy delle modifiche SEO utili e coerenti, e invio IndexNow dopo la pubblicazione. Restano esclusi DNS, segreti, database, autenticazione, modulo e servizi a pagamento.
- GSC, Bing e IndexNow erano già attivi (docs/LANZAMIENTO-2026-11.md); IndexNow: `node scripts/indexnow.mjs https://www.messinacasa360.it e251e6386007e2883fd65d5ad7cecfd5`.

## Decisioni del titolare — 14/12/2026
- Priorità attuale: posizionare il sito in modo organico (Search Console, contenuti, link interni, citazioni locali). Nessuna scheda Google Business Profile per ora.
- Google Business Profile: da valutare solo se il collaboratore di Messina aprirà un'attività propria, con i suoi dati reali e gestita da lui (`GBP-ELIGIBILITY.md`).
- Modello operativo dichiarato: il preventivo lo fa sempre una sola persona di riferimento a Messina (quella del telefono pubblicato), che poi si coordina con gli altri professionisti. I testi pubblici oggi dicono «una sola impresa specializzata»: **da riscrivere dopo conferma della formulazione esatta** (chi fa il sopralluogo, chi fattura e chi esegue; informativa privacy e termini da far rivedere). Nessun testo cambiato finora.
- Baseline Search Console: `SEO-BASELINE-2026-12-14.md` (612 impressioni, 2 clic, 14 giorni). Prossima lettura con 28 giorni di dati.
- Pubblicato: pulsanti Chiama e WhatsApp in intestazione e home (PR #4, R6).

## Osservato il 28/12/2026
- Sito: 32 URL della sitemap con 200, `index`, canonical corretto, un solo H1. Nessun errore runtime negli ultimi 7 giorni.
- Search Console 14-28/12: 545 impressioni, 7 clic (30/11-14/12: 612 e 2). Le pagine con posizione migliore sono le guide; le landing principali restano a pagina 2-5.
- Bilancio 2027: approvata dalla Camera il 22/12/2026, manca il Senato. Guida bonus da aggiornare solo dopo la Gazzetta Ufficiale (regola).
- Attività settimanale: risultava disattivata dal 24/11.
- In attesa del titolare: PR #5 (testi «unico referente»).
