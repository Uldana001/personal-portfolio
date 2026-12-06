# Project memory

## Product intent & audience

- Trilingual (EN/RU/KK) personal portfolio for Uldana Konyratbayeva, a KBTU student: education, projects, activities. Static HTML/CSS/vanilla JS.
- i18n via per-language dictionaries (`lang-en.js`, `lang-ru.js`, `lang-kk.js`) and an `assets/js/i18n.js` engine with `data-i18n` attributes.

## Brand personality & voice

- Personal, precise, accessibility-conscious (aria-labels, skip links, aria-expanded/pressed).
- Russian and Kazakh names/terms transliterated from the Kazakh original — user cares about correct Kazakh orthography (Ұ letter, correct case/possessive forms) and precise Kazakh/Russian terminology.

## Visual design & UX direction

- Card-based sections on education page (`.section` + `.level-label` heading + `.card`); new sections should reuse this pattern.
- Menu toggle: `data-menu-toggle` button with `data-label-open/close` as English fallback; aria-label is now sourced from the current dictionary (`menu.open`/`menu.close`) and refreshed on language switch and each toggle.
- Avoid external image dependencies in meta tags (og:image/twitter:image were removed for pointing to an external bolt.new URL).

## Decisions, constraints & rationale

- Canonical spellings: EN "Uldana Konyratbayeva"; RU "Ұлдана Коныратбаева", genitive "Ұлданы Коныратбаевой"; KK possessive "Ұлдана Коныратбаеваның". Applied across meta.brand, titles, descriptions, home.h1, avatar alt, footer.
- Terminology: RU education = "Образование", RU activities = "Увлечения"; KK activities = "Қызығушылықтар"; KK pr.fictional = "Тек ойдан құрастырылған деректер".
- Corrected Kazakh word forms: "дайындалудамын" (home.intro), "жіктегіштерін" (pr.p1.t).
- Additional training section on education page: ITC Bootcamp fullstack course, 322 hours (keys `edu.extra.h`/`edu.extra.t`); no certificate image or dates — only user-supplied claims.
- Scope discipline: user requests are exact-edit ("only these changes"); do not run commands unless asked.

## Open questions & assumptions

- RU `desc.activities` may need alignment with "Увлечения" — left unchanged, flagged to user, awaiting answer.
- No favicon/OG image strategy defined since external URL metas were removed.