# Diagrams (Mermaid source)

## Sitemap
```mermaid
flowchart TD
  H[Home - index.html] --> E[Education and subjects - education.html]
  H --> P[Projects - projects.html]
  H --> A[Activities - activities.html]
  H --> C[Plans, contact, privacy - contact.html]
  X[404.html - unknown address]
```

## Sequence: switching the language
```mermaid
sequenceDiagram
  actor V as Visitor
  participant B as Language buttons
  participant I as i18n.js
  participant D as lang-xx.js dictionary
  participant S as localStorage
  V->>B: click KK
  B->>I: setLanguage("kk")
  I->>I: validate code (en, ru, kk) else use en
  I->>D: read window.I18N.kk
  I->>I: replace texts, aria-labels, title, meta description, html lang
  I->>S: save "lang" inside try/catch
  I-->>V: the same page in Kazakh
```

## Component diagram
```mermaid
classDiagram
  class I18n {
    +supported: en, ru, kk
    +init()
    +detectLanguage()
    +setLanguage(code)
    +apply(dictionary)
    +save(code)
  }
  class Dictionary {
    +nav
    +pages
    +meta
    +aria
  }
  class Page {
    +data-i18n keys
    +title
    +lang
  }
  class LanguageSwitcher {
    +buttons
    +ariaPressed
  }
  class Navigation {
    +currentPage
    +toggleMenu()
  }
  I18n --> Dictionary : reads
  I18n --> Page : updates
  LanguageSwitcher --> I18n : calls setLanguage
  Navigation --> Page : marks aria-current
```
