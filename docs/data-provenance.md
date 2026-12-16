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

