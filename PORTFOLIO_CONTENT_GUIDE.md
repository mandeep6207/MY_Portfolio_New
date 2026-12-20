# Portfolio content guide

## Editing profile and portfolio copy

- `src/i18n/content.ts` is the source for profile details, project cards, expertise groups, timeline entries, achievements, patents, and research.
- Keep each user-facing string that needs translation as `{ en, hi }`; add the matching value to both locales.
- The home project gallery reads from `projects`. Keep the list at six curated featured entries unless the portfolio brief changes.
- There is no verified résumé PDF in the repository. The footer offers an email request instead; only replace it with a download link after adding the real file.
- Add experience to `processSteps` with `title`, `organization`, `duration`, `summary`, `details`, and `skills`. `summary` and `details` are localized.
- Keep patent titles/application numbers in the `patents` array. List research in `research`; do not change its status unless the author confirms the current status.
- `src/data/mandeep-knowledge.json` mirrors the public profile for downstream knowledge consumers. Update it when changing published facts in `content.ts`.

## Certifications

- `src/data/certifications.ts` is the single source for the dossier's credential labels, issuers, categories, and preview assets.
- Add a real `asset` and `credentialUrl` only after receiving the actual certificate file and credential link. The dossier displays downloads and verification actions only when their real values exist. Do not generate credential numbers, dates, certificate artwork, or verification links.
- Missing certificate files are represented as previews marked unavailable. Keep that notice until the genuine image and verification data are supplied.
- The interactive dossier is in `src/components/certifications/CertificationsDossier.tsx`; its presentation is isolated in `certifications.css`.
- `/certifications` and `/hi/certifications` are prerendered routes. Keep route metadata and Vercel/Express route maps aligned when changing these paths.

## Languages and routes

- English is the default at `/`; Hindi routes use `/hi`.
- `src/i18n/translations.ts` contains interface copy, while structured content is localized in `src/i18n/content.ts`.
- Route declarations, locale switching, prerendering and sitemap URLs are maintained in `src/lib/route.ts`, `src/i18n/LanguageContext.tsx`, `scripts/prerender.mjs`, `server/index.js`, and `vercel.json`.
- German URLs redirect to their Hindi equivalents. Avoid reintroducing German as a locale or writing the retired `de` preference into localStorage.

## Validation

Run `npm run typecheck` and `npm run build` after content or route changes. To check the generated site locally, run `npm run preview` and directly open the English and Hindi routes, including refreshes on `/certifications`, `/hi/certifications`, `/imprint`, and `/hi/privacy`.
