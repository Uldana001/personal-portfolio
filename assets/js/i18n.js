/* i18n engine: applies dictionary values to every element with a data-i18n attribute.
   Priority: ?lang=... > saved localStorage value > browser language (kk/ru/en) > en. */
(function () {
  "use strict";

  var LANGS = ["en", "ru", "kk"];
  var STORAGE_KEY = "portfolio-lang";

  function getLang(dict, lang) {
    return Object.prototype.hasOwnProperty.call(dict, lang) ? dict[lang] : null;
  }

  function savedLang() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      return LANGS.indexOf(v) !== -1 ? v : null;
    } catch (e) {
      return null; // corrupted or blocked storage: fall back to en
    }
  }

  function browserLang() {
    var candidates = [];
    if (navigator.languages) candidates = candidates.concat(navigator.languages);
    if (navigator.language) candidates.push(navigator.language);
    for (var i = 0; i < candidates.length; i++) {
      var l = String(candidates[i]).toLowerCase().split("-")[0];
      if (l === "kk" || l === "ru") return l;
      if (l === "en") return "en";
    }
    return null;
  }

  function urlLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      return LANGS.indexOf(q) !== -1 ? q : null;
    } catch (e) {
      return null;
    }
  }

  function detect() {
    return urlLang() || savedLang() || browserLang() || "en";
  }

  function save(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* saving is optional */
    }
  }

  function dict(lang) {
    return (window.I18N && window.I18N[lang]) || window.I18N.en || {};
  }

  function applyText(root, lang) {
    var d = dict(lang);
    var nodes = (root || document).querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (getLang(d, key) !== null) nodes[i].textContent = d[key];
    }
  }

  function applyAttr(root, lang) {
    var d = dict(lang);
    var nodes = (root || document).querySelectorAll("[data-i18n-attr]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var spec = el.getAttribute("data-i18n-attr"); // e.g. "aria-label:avatar.alt"
      var parts = spec.split(":");
      var attr = parts[0];
      var key = parts.slice(1).join(":");
      if (getLang(d, key) !== null) el.setAttribute(attr, d[key]);
    }
  }

  function applyHead(lang) {
    var d = dict(lang);
    var body = document.body;
    document.documentElement.setAttribute("lang", lang);
    var titleKey = body.getAttribute("data-title-key");
    if (titleKey && getLang(d, titleKey) !== null) document.title = d[titleKey];
    var descKey = body.getAttribute("data-desc-key");
    var meta = document.querySelector('meta[name="description"]');
    if (descKey && meta && getLang(d, descKey) !== null) meta.setAttribute("content", d[descKey]);
  }

  function setPressed(lang) {
    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].getAttribute("data-lang-btn") === lang;
      buttons[i].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  var menuOpen = false;

  function applyMenuLabel(lang) {
    var menu = document.querySelector("[data-menu-toggle]");
    if (!menu) return;
    var d = dict(lang);
    var fallbackOpen = menu.getAttribute("data-label-open");
    var fallbackClose = menu.getAttribute("data-label-close");
    var label = menuOpen
      ? (getLang(d, "menu.close") !== null ? d["menu.close"] : fallbackClose)
      : (getLang(d, "menu.open") !== null ? d["menu.open"] : fallbackOpen);
    menu.setAttribute("aria-label", label);
  }

  function setLanguage(lang, persist) {
    if (LANGS.indexOf(lang) === -1 || !window.I18N || !window.I18N[lang]) lang = "en";
    applyText(document, lang);
    applyAttr(document, lang);
    applyHead(lang);
    setPressed(lang);
    applyMenuLabel(lang);
    if (persist) save(lang);
  }

  function bindSwitcher() {
    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        setLanguage(this.getAttribute("data-lang-btn"), true);
      });
    }
  }

  function init() {
    setLanguage(detect(), false);
    bindSwitcher();
    var menu = document.querySelector("[data-menu-toggle]");
    var nav = document.getElementById("site-nav");
    if (menu && nav) {
      menu.addEventListener("click", function () {
        menuOpen = nav.classList.toggle("is-open");
        menu.setAttribute("aria-expanded", menuOpen ? "true" : "false");
        applyMenuLabel(document.documentElement.getAttribute("lang") || "en");
      });
    }
  }

  window.PortfolioI18N = { init: init, setLanguage: setLanguage };
  document.addEventListener("DOMContentLoaded", init);
})();
