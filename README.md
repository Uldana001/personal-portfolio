# Uldana Konyratbayeva — Portfolio

A static, trilingual (English / Russian / Kazakh) personal portfolio website for a KBTU Computer Systems and Software student. Built with plain HTML, CSS and vanilla JavaScript — no frameworks, no build step, no external requests.

## Purpose

Presents education, subjects, skills, study projects, activities and contact links in three languages. The site publishes no personal contact data, grades, documents or photos (see the privacy statement on the contact page).

## Structure

```
index.html        Home
education.html    Education, subjects, languages, skills
projects.html     Study projects (GitHub links open in a new tab)
activities.html   Interests and achievements
contact.html      Plans, contact links, privacy statement
404.html          Not-found page (wired up by .htaccess)
assets/css/style.css        All styles, system fonts only
assets/js/i18n.js           Language engine and mobile menu
assets/js/lang-en.js        English dictionary (window.I18N.en)
assets/js/lang-ru.js        Russian dictionary (window.I18N.ru)
assets/js/lang-kk.js        Kazakh dictionary (window.I18N.kk)
.htaccess         Apache config: 404 error document only
AGENTS.md         Conventions and acceptance criteria for assistants
```

## Run locally

Open `index.html` directly in a browser. The site also works from the `file://` protocol because dictionaries are plain scripts, not fetched JSON.

## How texts are translated

Page text lives in the three dictionary files, each setting `window.I18N.<lang>`. HTML markup contains the English text as the no-JavaScript fallback, with `data-i18n="key"` (textContent) and `data-i18n-attr="attr:key"` (attributes such as `aria-label`) markers. The language engine in `assets/js/i18n.js` applies the chosen language, updates `<html lang>`, `<title>` and the meta description, and saves the choice in `localStorage` (inside try/catch). Priority on load: `?lang=` query parameter, then the saved value, then the browser language (if kk/ru/en), then English.

### How to add a language

1. Copy `assets/js/lang-en.js` to `assets/js/lang-<code>.js` and translate every value (keep the keys unchanged). It must set `window.I18N.<code> = {...}`.
2. Add the new language code to the `LANGS` array in `assets/js/i18n.js`.
3. In every HTML page, add a button to the language switcher group: `<button type="button" data-lang-btn="<code>" aria-pressed="false">CODE</button>` and a `<script src="assets/js/lang-<code>.js"></script>` tag before `i18n.js`.
4. Extend the browser-language detection in `i18n.js` if the new language should be auto-selected.

## Deploy (InfinityFree)

Upload the repository files to the `htdocs` folder of your InfinityFree account, keeping the directory structure (`assets/…` next to the HTML files). The `.htaccess` in the root makes Apache serve `404.html` for missing pages. No build step is needed.
