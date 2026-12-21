# Adding a translation

English in `en.ts` defines the message keys and the fallback copy. Add keys incrementally to `es.ts`, `ca.ts`, or `ja.ts`. Select Español in the existing language menu to preview it. No route changes are required.

- Use `<Message id="roomsTitle" />` in server or client JSX. Asterisks mark *emphasis* and a newline creates a line break. Use the optional `emphasisClass` prop for responsive styling. Keep a heading together so translators can change word order.
- In client components, use `const { messages, date, yen, count } = useLanguage()` from `@/data/language`. Use plain messages for attributes. Keep placeholders such as `{price}`, `{date}`, and `{count}` intact. Translate both forms of a counted unit together.
- Keep URLs, form names, room numbers, rate IDs and extra IDs independent of displayed text. Format dates at the point of display. The hotel clock and cancellation deadlines use Japan time. Prices remain in yen.
- Static exports use English HTML and metadata. After hydration, a manual selection in the tab session takes priority. Otherwise, the first supported browser preference is used, matching regional variants such as es-MX to es. English is the fallback. The document language stays English for empty catalogs. Empty catalogs use British English formatting. Blank or missing entries use the English message. Incomplete plural pairs use English for both forms.
- When migrating more pages, move complete phrases into the catalog. Keep large menu and room descriptions in feature-specific data files keyed by stable identifiers. Avoid importing images or unrelated page data into the shared catalog.

Run `npm run lint`, `npx tsc --noEmit` and `npm run build`. Check the mobile and desktop navigation, a missing translation, and a language switch with a reservation in progress.
