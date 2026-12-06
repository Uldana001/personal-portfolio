# AGENTS.md — guidance for coding assistants working on this site

## Scope

Static, trilingual (en/ru/kk) personal portfolio for Uldana Konyratbayeva, deployed as plain files to a shared Apache host (InfinityFree). Plain HTML, CSS and vanilla JavaScript only. No frameworks, no npm packages, no build step, no external requests (no web fonts, CDNs, analytics or trackers).

## Commands

There is no build. To check changes, open `index.html` in a browser (the site works from `file://`). Any static file server also works, e.g. `python3 -m http.server`, but nothing is required.

## Structure and conventions

- All page text lives in `assets/js/lang-en.js`, `lang-ru.js`, `lang-kk.js` (`window.I18N.<lang>`). Markup never hard-codes non-English text; English in the markup is the no-JavaScript fallback, keyed by `data-i18n` (textContent) and `data-i18n-attr="attr:key"` (attributes).
- Per-page `<title>` and meta description come from the `data-title-key` / `data-desc-key` attributes on `<body>`.
- Every page repeats the same header, `<nav>`, language switcher (EN/RU/KK, `aria-pressed`) and footer. The current page link has `aria-current="page"`.
- Language rules: `?lang=` query param beats the saved `localStorage` value, which beats the browser language (kk/ru/en), which beats English. Storage access is inside try/catch; unknown or corrupted values fall back to `en` without errors.
- Style: dark deep-indigo theme, magenta/cyan/yellow accents, dashed card borders, pill labels, system fonts only, animations only inside `@media (prefers-reduced-motion: no-preference)`, touch targets at least 44 px, responsive from 320 px to 1920 px.
- External links: `target="_blank" rel="noopener noreferrer"`. CSP meta tag on every page allows only `'self'` (`img-src 'self' data:`).
- Accessibility: semantic landmarks, one `h1` per page, skip link, visible `:focus-visible` outlines, translated `aria-label`s, `<html lang>` updated on switch.

## Acceptance criteria

- AC-01 the home page first screen shows the name, the specialty and a link to the projects.
- AC-02 on every page the language can be switched to kk/ru/en, the same page stays open and `html lang` changes.
- AC-03 the education page lists KBTU, the specialty and all 7 subjects with descriptions.
- AC-04 at 360 px width the menu is usable with no horizontal scroll.
- AC-05 project links open GitHub in a new tab.
- AC-06 all links are reachable with the Tab key with a visible focus.
- AC-07 no email, phone, address, grades or photo appear anywhere.

## Never

- Never add real personal data beyond the approved content (no email, phone, address, grades, documents or photographs) and never add secrets to the repository.
- Never add placeholder text, lorem ipsum, fake testimonials, invented achievements, numbers or links.
- Never introduce frameworks, package managers, build steps or third-party assets.
