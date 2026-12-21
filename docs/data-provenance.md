# Data provenance

Comments removed on 2026-12-16 in the repo sweep, copied verbatim from commit 9359920. Each block shows the file and its first line number. JSDoc type tags stay in the code, because the type checker reads them.

## `functions/_middleware.js`

Line 1:

```
// www sends visitors to the apex domain.
```

## `public/admin/config.yml`

Line 1:

```
# Sveltia CMS: Anna edits src/data/site.json and the portrait folder. Each save is a commit to main,
# which triggers the GitHub Action that builds and deploys to Cloudflare Pages.
```

## `src/config.ts`

Line 1:

```
// Worker and Turnstile widget in Anna's Cloudflare account.
```

## `src/pages/index.astro`

Line 10:

```
// The CMS stores the image path as text; resolve it to the bundled asset by file name.
```

Line 124:

```
    // Turnstile is ~760 KiB, so it loads only when the contact form comes near the viewport.
```

Line 142:

```
    // The Worker redirects back with ?fel=<reason> when a message could not be sent.
```

Line 155:

```
    // Utan Turnstile-svar skulle Workern skicka tillbaka till en tom sida och texten vore borta.
    // Formuläret skickas därför först när kontrollen är klar.
```

## `src/styles/global.css`

Line 1:

```
/* Values follow Anna's mockup (fran-anna-2026-10-22). Deviations are marked "avvikelse" and listed in DESIGN.md. */
```

Line 37:

```
/* avvikelse: tillgänglighet */
```

## `worker/src/index.js`

Line 1:

```
// Receives the contact form as a plain HTML POST, checks Turnstile, e-mails Anna and redirects the visitor.
// The message only lives in memory for the duration of the request: no storage, no logging of content.
```

Line 36:

```
    // Ett nätverksfel eller ett svar som inte är JSON ger sidans felbesked i stället för Cloudflares felsida.
```

Line 52:

```
    // Inget kvitto till besökaren: ett kvitto i inkorgen kan avslöja att personen sökt psykoterapi.
```

## `worker/test/index.test.mjs`

Line 1:

```
// node --test worker/test: Workern utan nätverk. Turnstiles svar styrs av stubben.
```

Comments removed on 2026-12-18, copied verbatim from commit 4b7942a:

## `worker/src/mail-kit.mjs`

Line 1:

```
// Webraketens mejlkit. Källa: webraketen-starter-1. Synkas till alla sajter; ändra bara här.
```

Line 2:

```
// Varje mall returnerar { subject, preheader, html, text, replyTo, headers }.
```

Line 3:

```
// Inga beroenden. Inga kopior (bcc/cc) till Webraketen: beslut 2026-11-09.
```

Line 7:

```
// ---------- Tema ----------
```

Line 8:

```
// Tema byggs ur sajtens DESIGN.md och ligger i netlify/functions/_mail-theme.mjs (export default { ... }).
```

Line 9:

```
// logo/logoDark: { src (absolut PNG-url), width, height }. logoDark visas i mörkt läge där klienten stöder det.
```

Line 29:

```
// ---------- Språk ----------
```

Line 30:

```
// Svenska är standard. lang: 'en' används av makeeuropesafeagain, uaehandbook och webrocket-ae.
```

Line 38:

```
// Belopp i temats valuta. SEK skrivs "1 057 kr", andra valutor med Intl (t.ex. €29.00).
```

Line 45:

```
// ---------- Svensk formatering ----------
```

Line 65:

```
// ---------- Fält: etiketter, värden, filter ----------
```

Line 83:

```
// Id:n, klick-id och referensnummer går igenom tecken för tecken: WROS och Google Ads matchar på dem.
```

Line 90:

```
// Object.hasOwn: ett formulärfält som heter constructor eller toString får aldrig Object-prototypens funktion.
```

Line 114:

```
// falt: objekt i formulärets ordning. Returnerar [{ etikett, varde, href? }] utan tomma och tekniska rader.
```

Line 129:

```
// ---------- HTML-byggstenar ----------
```

Line 189:

```
// Textversion byggd ur samma modell som html.
```

Line 193:

```
// ---------- 1. Ägarnotis: ny förfrågan, beställning eller lead till företaget ----------
```

Line 194:

```
// lead: { namn, telefon, epost, tjanst, meddelande, falt:{övriga fält i formulärets ordning}, sida, tid, ref, requestId }
```

Line 195:

```
// WROS läser notisen (packages/core/src/lib/leads/parse-resend.ts): ämnet börjar med "Ny förfrågan" eller
```

Line 196:

```
// "Ny lead", raden "Request-ID: lead_…" finns i texten, Namn/Telefon/E-post/Tjänst är tabellrader och
```

Line 197:

```
// meddelandet ligger i ett pre-wrap-block. Ändra inte de delarna utan att ändra parsern.
```

Line 217:

```
// ---------- 2. Bekräftelse till den som skickade ----------
```

Line 218:

```
// kund: { namn, epost }, sammanfattning: { fält som visas }, tjanst, ref, steg: [valfria egna steg]
```

Line 219:

```
// lofte: eget löfte för en leverans eller ett beslut ("Du får analysen inom 24 timmar."). Utan lofte lovas svar inom en arbetsdag.
```

Line 220:

```
// stycken: fria stycken efter stegen, t.ex. villkor.
```

Line 249:

```
// ---------- 3. Order, offert, signerad offert, korrektur, status ----------
```

Line 250:

```
// typ: 'order' | 'offert' | 'signerad' | 'korrektur' | 'status'. rader: [{ text, detalj, antal, apris }]. summa: { moms, rut, frakt, rabatt }
```

Line 251:

```
// typ 'status' (trycks, skickad, publicerat, avvisat): rubrik och info krävs, rader valfria, knapp t.ex. spårning.
```

Line 290:

```
// ---------- 4. Rapport (månad, dag, morgon, kampanj) ----------
```

Line 291:

```
// nyckeltal: [{ etikett, varde, forra, enhet:'st'|'kr'|'%', battreNar:'upp'|'ned' }]. sektioner: [{ rubrik, rader:[{etikett,varde}] , punkter:[] }]
```

Line 317:

```
// ---------- 5. Driftlarm (internt) ----------
```

Line 318:

```
// niva: 'akut' | 'varning' | 'info'. Fyra delar: vad, orsak, åtgärd, vad som händer sen.
```

Line 332:

```
// ---------- 6. Inloggningslänk och bekräftelselänk ----------
```

Line 333:

```
// bekrafta: { amne, rubrik, text, knapp } gör samma mall till en bekräftelselänk (prenumeration, recension,
```

Line 334:

```
// inbjudan, påminnelser). Utan bekrafta blir det en inloggningslänk.
```

Line 351:

```
// ---------- 7. Utskick (första kontakt, uppföljning, pressmeddelande) ----------
```

Line 352:

```
// Enkel och personlig: ingen logga, inget kort. Ämnet får aldrig börja med Sv:, Re: eller Fwd: vid första kontakt.
```

Line 353:

```
// knappar: [{ text, href }] visas som länkar under texten (t.ex. Läs hela, Ja, Nej, Öppna flyttplanen).
```

Line 368:

```
// ---------- Skicka via Resend ----------
```

Line 369:

```
// Inga bcc/cc till Webraketen. tracking stängs av per mejl för allt utom utskick.
```

## `worker/src/mail-theme.mjs`

Line 1:

```
// Sajtens tema för mejlkitet. Värdena kommer ur DESIGN.md och src/data/site.json.
```

Line 2:

```
// logo: absolut PNG på sajtens domän (public/mail/logo.png), 2x täthet. Logon är ett märke utan text.
```

Comments removed on 2026-12-21, copied verbatim:

## `worker/wrangler.jsonc`

```
// Contact form: verifies Turnstile and forwards the message by e-mail. Nothing is stored or logged.
// Secret: TURNSTILE_SECRET (wrangler secret put TURNSTILE_SECRET)
```
