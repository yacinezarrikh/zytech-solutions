/* ZY Tech Solutions — rendu.
   Toutes les chaînes viennent de content.js (généré depuis content.json). */
(function () {
  "use strict";

  var C = window.ZY_CONTENT;
  if (!C) {
    document.documentElement.setAttribute("data-error", "content-missing");
    var lg = (document.documentElement.getAttribute("lang") || "fr").slice(0, 2);
    var LF = {
      fr: ["Le contenu n'a pas pu se charger.", "Le site n'a pas pu récupérer son contenu. Vérifiez votre connexion, puis rechargez la page.", "Recharger la page"],
      ar: ["تعذّر تحميل محتوى الموقع.", "لم يتمكن الموقع من تحميل محتواه. تحقق من اتصالك بالإنترنت ثم أعد تحميل الصفحة.", "أعد تحميل الصفحة"],
      en: ["The content could not load.", "The site could not fetch its content. Check your connection, then reload the page.", "Reload the page"]
    };
    var L = LF[lg] || LF.fr;
    var host = document.getElementById("main") || document.body;
    host.innerHTML = '<section class="sec"><div class="wrap"><div class="load-error" role="alert">' +
      "<h1>" + L[0] + "</h1><p>" + L[1] + '</p><p><a class="btn btn-primary" href="' + location.pathname + '">' + L[2] + "</a></p>" +
      "</div></div></section>";
    return;
  }

  var body = document.body;
  var pageId = body.getAttribute("data-page") || "home";
  var base = body.getAttribute("data-base") || "";
  var LS_KEY = "zy-lang";

  /* ---------- icônes (SVG inline, trait, currentColor) ---------- */
  var S = function (d) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  };
  var ICONS = {
    camera: S('<path d="M3 8.5h11.5v7H3z"/><path d="M14.5 11l5.2-2.6v7.2L14.5 13z"/><path d="M7 18.5v2M13 18.5v2"/>'),
    alarm: S('<path d="M6 16V10a6 6 0 1112 0v6l1.5 2.5h-15L6 16z"/><path d="M10 21a2 2 0 004 0"/><path d="M12 3V1.6"/>'),
    flame: S('<path d="M12 21c3.6 0 6-2.4 6-5.4 0-4.2-4.3-5.9-3.4-11.6-2.6 1.2-4.4 3.6-4.4 5.9 0 1.2.4 2 .4 2S9 11 8 10.2c-.7 1.2-2 2.9-2 5.4C6 18.6 8.4 21 12 21z"/>'),
    access: S('<rect x="3" y="5" width="13" height="10" rx="1.6"/><path d="M6.5 9.5h5"/><path d="M19 7v10"/><circle cx="19" cy="12" r="1.1"/>'),
    lock: S('<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/><circle cx="12" cy="15.5" r="1.4"/>'),
    network: S('<rect x="9" y="2.5" width="6" height="5" rx="1.2"/><rect x="2" y="16.5" width="6" height="5" rx="1.2"/><rect x="16" y="16.5" width="6" height="5" rx="1.2"/><path d="M12 7.5v4M5 16.5v-2.2h14v2.2"/>'),
    energy: S('<rect x="2.5" y="7" width="19" height="10" rx="1.6"/><path d="M6 7v10M10 7v10M14 7v10M18 7v10"/><path d="M2.5 11.5h19"/>'),
    gate: S('<path d="M3 20V8l9-4 9 4v12"/><path d="M7 20v-7h10v7"/><path d="M7 16h10"/><path d="M2 20h20"/>'),
    check: S('<path d="M4 12.5l5 5L20 6.5"/>'),
    arrow: S('<path d="M4 12h15"/><path d="M13 6l6 6-6 6"/>'),
    phone: S('<path d="M5 3.5h3.2l1.6 4-2.2 1.4a11.5 11.5 0 005.5 5.5l1.4-2.2 4 1.6V17a2 2 0 01-2.2 2A15.5 15.5 0 013.5 5.7 2 2 0 015 3.5z"/>'),
    mail: S('<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
    wa: S('<path d="M20.5 11.6a8.5 8.5 0 01-12.6 7.5L3.5 20.5l1.4-4.4A8.5 8.5 0 1120.5 11.6z"/><path d="M8.6 8.1c.4-.8 1.4-.6 1.8 0l.7 1.3c.2.4 0 .8-.3 1l-.6.4c.6 1.3 1.5 2.1 2.7 2.6l.4-.6c.2-.3.6-.4 1-.2l1.4.7c.7.3.8 1.4.1 1.9-1.3.9-3 .6-4.6-.6-1.6-1.2-2.9-3.1-2.9-4.6 0-.6.1-1.2.3-1.9z"/>'),
    pin: S('<path d="M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>'),
    clock: S('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    shield: S('<path d="M12 2.8l7.5 3v6.1c0 4.6-3.1 8.2-7.5 9.3-4.4-1.1-7.5-4.7-7.5-9.3V5.8z"/><path d="M8.6 12l2.4 2.4 4.4-4.6"/>'),
    doc: S('<path d="M14 2.5H6.5a2 2 0 00-2 2v15a2 2 0 002 2h11a2 2 0 002-2V8z"/><path d="M14 2.5V8h5.5"/><path d="M8.5 13h7M8.5 16.5h4.5"/>'),
    layers: S('<path d="M12 3l8.5 4.5L12 12 3.5 7.5z"/><path d="M3.5 12.5L12 17l8.5-4.5"/>'),
    tool: S('<path d="M14.5 6.5a3.5 3.5 0 004.9 4.3L21 12.5 12.5 21 3 11.5l1.7-1.4a3.5 3.5 0 004.3 4.9"/>'),
    menu: S('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: S('<path d="M6 6l12 12M18 6L6 18"/>'),
    warn: S('<path d="M12 3.5L21.5 20H2.5z"/><path d="M12 9.5v4.5M12 17h.01"/>'),
    sun: S('<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>'),
    moon: S('<path d="M20 14.2A8.2 8.2 0 019.8 4a8.4 8.4 0 100 16 8.2 8.2 0 0010.2-5.8z"/>'),
    globe: S('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.4 3.8 5.3 3.8 8.5S14.5 18.1 12 20.5c-2.5-2.4-3.8-5.3-3.8-8.5S9.5 5.9 12 3.5z"/>')
  };
  var ic = function (n) { return ICONS[n] || ICONS.check; };

  /* ---------- helpers ---------- */
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var rich = function (s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\[\[(.+?)\]\]/g, '<span class="ph">$1</span>');
  };
  var t = function (obj, lang) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] != null ? obj[lang] : (obj.fr != null ? obj.fr : "");
  };
  var href = function (p) { return base + p; };
  // WhatsApp : même numéro que le téléphone affiché, message pré-rempli dans la langue du visiteur.
  // Validation : un e-mail mal formé ou un numéro sans chiffres partaient tels quels dans le brouillon.
  function checkContact(get, f, wrong) {
    var email = get("email") || get("E-mail") || "";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) wrong.push(t(C.ui.formErrors.email, lang));
    var tel = get("tel") || get("Telephone") || "";
    var digits = tel.replace(/\D/g, "");
    if (tel && digits.length < 6) wrong.push(t(C.ui.formErrors.phone, lang));
  }

  // Deux messages distincts : ce qui manque, et ce qui est mal écrit.
  function formProblem(missing, wrong, f) {
    var out = [];
    if (missing.length) out.push(t(f.errorRequired, lang) + " " + missing.join(", "));
    if (wrong.length) out.push(t(C.ui.formErrors.prefix, lang) + " " + wrong.join(", "));
    return out.join(". ");
  }

  function waUrl(text) {
    var w = C.site.contact.whatsapp;
    if (!w) return "";
    var msg = typeof text === "string" ? text : t(w.message, lang);
    return "https://wa.me/" + w.raw + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }
  var lang = "fr";
  // Enable only after the FormSubmit activation has been verified.
  var FORM_SUBMIT_ACTIVE = false;

  function detectLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "ar" || q === "fr" || q === "en") return q;
    var h = location.hash.replace("#", "");
    if (h === "ar" || h === "fr" || h === "en") return h;
    try { var v = localStorage.getItem(LS_KEY); if (v === "ar" || v === "fr" || v === "en") return v; } catch (e) {}
    return C.site.defaultLang || "fr";
  }

  /* ---------- header / footer ---------- */
  function renderHeader() {
    var ui = C.ui;
    var navHtml = C.nav.map(function (n) {
      var cur = n.id === pageId || (n.id === "services" && C.services.some(function (s) { return s.id === pageId; }));
      return '<a href="' + href(n.slug) + '"' + (cur ? ' aria-current="page"' : "") + ">" + rich(t(n.label, lang)) + "</a>";
    }).join("");
    return '<a class="skip" href="#main">' + rich(t(ui.skip, lang)) + "</a>" +
      '<header class="hdr"><div class="wrap hdr-in">' +
        '<a class="brand" href="' + href("index.html") + '">' +
          '<span class="mark">' + ic("shield") + "</span>" +
          "<span><b>" + esc(C.site.name) + "</b><span>" + rich(t(C.site.tagline, lang)) + "</span></span>" +
        "</a>" +
        '<button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="' + esc(t(ui.menuLabel, lang)) + '">' + ic("menu") + "</button>" +
        '<nav class="nav" id="nav" aria-label="' + esc(t(ui.navLabel, lang)) + '">' + navHtml +
          '<span class="lang" role="group" aria-label="' + esc(t(ui.langLabel, lang)) + '">' +
            '<button type="button" data-lang="fr" aria-pressed="' + (lang === "fr") + '">FR</button>' +
            '<button type="button" data-lang="ar" aria-pressed="' + (lang === "ar") + '">ع</button>' +
            '<button type="button" data-lang="en" aria-pressed="' + (lang === "en") + '">EN</button>' +
          "</span>" +
        "</nav>" +
        '<a class="hdr-app" href="' + esc(C.site.proDevisUrl) + '" target="_blank" rel="noopener noreferrer" title="' + esc(t(ui.proDevis.navTitle, lang)) + '">' +
          "<span>" + esc(t(ui.proDevis.navLabel, lang)) + "</span>" + ic("arrow") +
        "</a>" +
        '<button class="theme-btn" type="button" data-theme-toggle aria-label="' + esc(t(ui.themeToggle, lang)) + '">' + ic(theme() === "dark" ? "sun" : "moon") + "</button>" +
      "</div></header>";
  }

  function renderFooter() {
    var f = C.ui.footer, ct = C.site.contact;
    var links = C.nav.map(function (n) { return "<li><a href=\"" + href(n.slug) + "\">" + rich(t(n.label, lang)) + "</a></li>"; }).join("");
    var svc = C.services.map(function (s) { return "<li><a href=\"" + href(s.slug) + "\">" + rich(t(s.name, lang)) + "</a></li>"; }).join("");
    var mb = C.ui.mbar;
    var bar = '<div class="mbar" role="group" aria-label="' + esc(t(mb.label, lang)) + '">' +
      '<a class="mbar-btn" href="tel:' + esc(ct.phoneRaw) + '">' + ic("phone") + "<span>" + esc(t(mb.call, lang)) + "</span></a>" +
      '<a class="mbar-btn mbar-wa" href="' + waUrl() + '" target="_blank" rel="noopener noreferrer">' + ic("wa") + "<span>" + esc(t(C.ui.wa.label, lang)) + "</span></a>" +
      '<a class="mbar-btn mbar-quote" href="' + href("devis.html") + '">' + ic("doc") + "<span>" + esc(t(mb.quote, lang)) + "</span></a>" +
      "</div>";
    return bar + '<footer class="ftr"><div class="wrap">' +
      '<div class="ftr-top">' +
        '<div class="ftr-brand"><a class="brand" href="' + href("index.html") + '"><span class="mark">' + ic("shield") + "</span><span><b>" + esc(C.site.name) + "</b></span></a>" +
          "<p>" + rich(t(f.blurb, lang)) + "</p></div>" +
        "<div><h3>" + rich(t(f.colServices, lang)) + "</h3><ul>" + svc + "</ul></div>" +
        "<div><h3>" + rich(t(f.colSite, lang)) + "</h3><ul>" + links + "</ul></div>" +
        "<div><h3>" + rich(t(f.colContact, lang)) + "</h3><ul>" +
          "<li><a href=\"tel:" + esc(ct.phoneRaw) + "\">" + esc(ct.phoneDisplay) + "</a></li>" +
          "<li><a href=\"" + waUrl() + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + esc(t(C.ui.wa.label, lang)) + "</a></li>" +
          "<li><a dir=\"ltr\" href=\"mailto:" + esc(ct.email) + "\">" + esc(ct.email) + "</a></li>" +
        "</ul></div>" +
      "</div>" +
      '<div class="ftr-bot"><span>' + rich(t(f.legal, lang)) + "</span><span>" + rich(t(f.built, lang)) + "</span></div>" +
      "</div></footer>";
  }

  /* ---------- blocs de contenu ---------- */
  var RENDER = {
    hero: function (b) {
      return '<section class="hero"><div class="wrap hero-in">' +
        '<div class="hero-copy">' +
          '<span class="eyebrow">' + rich(t(b.eyebrow, lang)) + "</span>" +
          "<h1>" + rich(t(b.title, lang)) + "</h1>" +
          '<p class="lead">' + rich(t(b.lead, lang)) + "</p>" +
          (b.ctas ? '<div class="cta-row">' + b.ctas.map(function (c, i) {
            return '<a class="btn ' + (i === 0 ? "btn-primary" : "btn-ghost") + '" href="' + href(c.slug) + '">' + rich(t(c.label, lang)) + (i === 0 ? ic("arrow") : "") + "</a>";
          }).join("") + "</div>" : "") +
        "</div>" +
        '<div class="hero-art" aria-hidden="true">' + heroArt() + "</div>" +
        "</div>" +
        '<div class="wrap"><div class="specs">' + (b.specs || []).map(function (s) {
          return "<div>" + ic(s.icon) + "<span>" + rich(t(s.text, lang)) + "</span></div>";
        }).join("") + "</div></div>" +
      "</section>";
    },

    servicesGrid: function (b) {
      return '<section class="sec" id="' + (b.id || "services") + '"><div class="wrap">' +
        head(b) +
        '<div class="grid g-3">' + C.services.map(function (s) {
          return '<a class="card" href="' + href(s.slug) + '">' +
            '<span class="ico">' + ic(s.icon) + "</span>" +
            "<h3>" + rich(t(s.name, lang)) + "</h3>" +
            "<p>" + rich(t(s.short, lang)) + "</p>" +
            '<span class="more">' + rich(t(C.ui.learnMore, lang)) + ic("arrow") + "</span></a>";
        }).join("") + "</div></div></section>";
    },

    steps: function (b) {
      var items = b.items || C.process || [];
      return '<section class="sec" id="' + (b.id || "methode") + '"><div class="wrap">' + head(b) +
        '<div class="steps">' + items.map(function (s) {
          return '<div class="step"><h3>' + rich(t(s.title, lang)) + "</h3><p>" + rich(t(s.text, lang)) + "</p></div>";
        }).join("") + "</div></div></section>";
    },

    cases: function (b) {
      var items = (b.items || C.cases).slice(0, b.limit || 99);
      return '<section class="sec" id="' + (b.id || "realisations") + '"><div class="wrap">' + head(b) +
        '<div class="grid g-2">' + items.map(function (c) {
          return '<article class="case"><div class="case-top"><span class="tag">' + rich(t(c.sector, lang)) + '</span><span class="badge-ph">' + rich(t(C.ui.placeholderBadge, lang)) + "</span></div>" +
            "<h3>" + rich(t(c.title, lang)) + "</h3>" +
            "<dl>" +
              "<dt>" + rich(t(C.ui.caseLabels.problem, lang)) + "</dt><dd>" + rich(t(c.problem, lang)) + "</dd>" +
              "<dt>" + rich(t(C.ui.caseLabels.installed, lang)) + "</dt><dd>" + rich(t(c.installed, lang)) + "</dd>" +
              "<dt>" + rich(t(C.ui.caseLabels.outcome, lang)) + "</dt><dd>" + rich(t(c.outcome, lang)) + "</dd>" +
            "</dl></article>";
        }).join("") + "</div></div></section>";
    },

    columns: function (b) {
      return '<section class="sec"><div class="wrap"><div class="cols">' + b.cols.map(function (c) {
        return '<div class="col"><h3>' + ic(c.icon || "check") + rich(t(c.title, lang)) + "</h3><ul class=\"tick\">" +
          c.items.map(function (i) { return "<li><span>" + rich(t(i, lang)) + "</span></li>"; }).join("") + "</ul></div>";
      }).join("") + "</div></div></section>";
    },

    scope: function (b) {
      return '<section class="sec" id="' + (b.id || "perimetre") + '"><div class="wrap">' + head(b) +
        '<div class="scope">' + b.items.map(function (i) {
          return "<div>" + ic(i.icon || "check") + "<div><strong>" + rich(t(i.title, lang)) + "</strong><span>" + rich(t(i.text, lang)) + "</span></div></div>";
        }).join("") + "</div></div></section>";
    },

    prose: function (b) {
      return '<section class="sec"><div class="wrap"><div style="max-width:70ch;display:flex;flex-direction:column;gap:16px">' +
        (b.eyebrow ? '<span class="eyebrow">' + rich(t(b.eyebrow, lang)) + "</span>" : "") +
        (b.title ? "<h2>" + rich(t(b.title, lang)) + "</h2>" : "") +
        b.paras.map(function (p) { return '<p class="lead">' + rich(t(p, lang)) + "</p>"; }).join("") +
        "</div></div></section>";
    },

    notice: function (b) {
      return '<div class="wrap" style="padding-block:30px 0"><div class="notice">' + ic("warn") + "<div>" + rich(t(b.text, lang)) + "</div></div></div>";
    },

    band: function (b) {
      return '<section class="band"><div class="wrap band-in"><div><h2>' + rich(t(b.title, lang)) + "</h2><p>" + rich(t(b.text, lang)) + "</p></div>" +
        '<div class="cta-row" style="margin:0"><a class="btn btn-primary" href="' + href(b.cta.slug) + '">' + rich(t(b.cta.label, lang)) + ic("arrow") + "</a></div>" +
        "</div></section>";
    },

    contact: function (b) {
      var f = b.form, ct = C.site.contact;
      var dp = (C.pages.devis[lang] || C.pages.devis.fr).blocks.filter(function (x) { return x.type === "devis"; })[0].form;
      var opts = C.services.map(function (s) { return "<option>" + esc(t(s.name, lang)) + "</option>"; }).join("");
      return '<section class="sec"><div class="wrap contact-grid">' +
        "<form class=\"form\" id=\"devis\" novalidate>" +
          "<h2>" + rich(t(f.title, lang)) + "</h2>" +
          '<p class="form-note">' + rich(t(f.intro, lang)) + "</p>" +
          '<div class="row2">' +
            '<div class="field"><label for="f-nom">' + rich(t(f.name, lang)) + '</label><input id="f-nom" name="nom" autocomplete="name" required></div>' +
            '<div class="field"><label for="f-tel">' + rich(t(f.phone, lang)) + '</label><input id="f-tel" name="tel" type="tel" autocomplete="tel" inputmode="tel" required></div>' +
          "</div>" +
          '<div class="row2">' +
            '<div class="field"><label for="f-mail">' + rich(t(f.email, lang)) + '</label><input id="f-mail" name="email" type="email" autocomplete="email"></div>' +
            '<div class="field"><label for="f-soc">' + rich(t(f.company, lang)) + ' <span class="hint">' + rich(t(f.optional, lang)) + '</span></label><input id="f-soc" name="societe" autocomplete="organization"></div>' +
          "</div>" +
          '<div class="field"><label for="f-svc">' + rich(t(f.service, lang)) + '</label><select id="f-svc" name="service">' + opts + "<option>" + esc(t(f.other, lang)) + "</option></select></div>" +
          '<div class="field"><label for="f-msg">' + rich(t(f.message, lang)) + '</label><textarea id="f-msg" name="message" required maxlength="800"></textarea><p class="hint">' + rich(t(C.ui.msgLimit, lang)) + "</p></div>" +
          '<button class="btn btn-primary" type="submit">' + rich(t(f.submit, lang)) + ic("arrow") + "</button>" +
          '<p class="form-status" id="form-status" role="status" aria-live="polite"></p>' +
          '<p class="form-note">' + rich(t(f.note, lang)) + "</p>" +
          '<div class="draft-panel" id="contact-draft-panel" hidden>' +
            "<h3>" + rich(t(dp.draftTitle, lang)) + "</h3>" +
            '<div class="cta-row" style="margin:0">' +
              '<button class="btn btn-ghost" id="contact-copy-button" type="button">' + rich(t(dp.copyRequest, lang)) + "</button>" +
            "</div>" +
            '<p class="form-note">' + rich(t(dp.fallback, lang)) + "</p>" +
            '<div class="field"><label for="contact-copy-text">' + rich(t(dp.copyLabel, lang)) + '</label><textarea id="contact-copy-text" rows="8" readonly dir="auto"></textarea></div>' +
            '<p class="form-note">' + rich(t(dp.directLabel, lang)) + ' <a dir="ltr" href="mailto:' + esc(ct.email) + '">' + esc(ct.email) + "</a></p>" +
          "</div>" +
        "</form>" +
        '<aside class="info">' +
          '<div class="info-item">' + ic("phone") + "<div><span>" + rich(t(b.labels.phone, lang)) + "</span><a href=\"tel:" + esc(ct.phoneRaw) + "\">" + esc(ct.phoneDisplay) + "</a><p dir=\"ltr\" style=\"font-size:13px;color:var(--muted)\">" + esc(ct.phoneIntl) + "</p></div></div>" +
          '<div class="info-item">' + ic("wa") + "<div><span>" + esc(t(C.ui.wa.label, lang)) + "</span><a dir=\"ltr\" href=\"" + waUrl() + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + esc(ct.phoneIntl) + "</a></div></div>" +
          '<div class="info-item">' + ic("mail") + "<div><span>" + rich(t(b.labels.email, lang)) + "</span><a dir=\"ltr\" href=\"mailto:" + esc(ct.email) + "\">" + esc(ct.email) + "</a></div></div>" +
          '<div class="info-item">' + ic("pin") + "<div><span>" + rich(t(b.labels.address, lang)) + "</span><p>" + rich(t(ct.address, lang)) + "</p></div></div>" +
          '<div class="info-item">' + ic("clock") + "<div><span>" + rich(t(b.labels.hours, lang)) + "</span><p>" + rich(t(ct.hours, lang)) + "</p></div></div>" +
        "</aside>" +
      "</div></section>";
    },

    devis: function (b) {
      var f = b.form, ct = C.site.contact;
      var introText = FORM_SUBMIT_ACTIVE ? t(f.autoIntro, lang) : t(f.intro, lang);
      var noteText = FORM_SUBMIT_ACTIVE ? t(f.autoNote, lang) : t(f.note, lang);
      var submitText = FORM_SUBMIT_ACTIVE ? t(f.autoSubmit, lang) : t(f.submit, lang);
      var siteOpts = f.siteTypes.map(function (s) { return "<option>" + esc(t(s, lang)) + "</option>"; }).join("");
      var timeOpts = f.timings.map(function (s) { return "<option>" + esc(t(s, lang)) + "</option>"; }).join("");
      var checks = C.services.map(function (s) {
        var n = esc(t(s.name, lang));
        return '<label class="check"><input type="checkbox" name="Domaines" value="' + n + '"><span>' + n + "</span></label>";
      }).join("");
      return '<section class="sec"><div class="wrap contact-grid">' +
        '<form class="form" id="devis-form" novalidate>' +
          "<h2>" + rich(t(f.title, lang)) + "</h2>" +
          '<p class="form-note">' + rich(introText) + "</p>" +
          '<div class="row2">' +
            '<div class="field"><label for="d-nom">' + rich(t(f.name, lang)) + '</label><input id="d-nom" name="Nom" autocomplete="name" required></div>' +
            '<div class="field"><label for="d-tel">' + rich(t(f.phone, lang)) + '</label><input id="d-tel" name="Telephone" type="tel" autocomplete="tel" inputmode="tel" required></div>' +
          "</div>" +
          '<div class="row2">' +
            '<div class="field"><label for="d-mail">' + rich(t(f.email, lang)) + '</label><input id="d-mail" name="E-mail" type="email" autocomplete="email"></div>' +
            '<div class="field"><label for="d-soc">' + rich(t(f.company, lang)) + ' <span class="hint">' + rich(t(f.optional, lang)) + '</span></label><input id="d-soc" name="Societe" autocomplete="organization"></div>' +
          "</div>" +
          '<div class="row2">' +
            '<div class="field"><label for="d-ville">' + rich(t(f.city, lang)) + '</label><input id="d-ville" name="Ville" autocomplete="address-level2"></div>' +
            '<div class="field"><label for="d-type">' + rich(t(f.siteType, lang)) + '</label><select id="d-type" name="Type de site">' + siteOpts + "</select></div>" +
          "</div>" +
          '<div class="field"><span class="lbl">' + rich(t(f.systems, lang)) + '</span><div class="checks">' + checks + '</div><p class="hint">' + rich(t(f.systemsHint, lang)) + "</p></div>" +
          '<div class="field"><label for="d-delai">' + rich(t(f.timing, lang)) + '</label><select id="d-delai" name="Delai">' + timeOpts + "</select></div>" +
          '<div class="field"><label for="d-msg">' + rich(t(f.message, lang)) + '</label><textarea id="d-msg" name="Message" required maxlength="800"></textarea><p class="hint">' + rich(t(C.ui.msgLimit, lang)) + "</p></div>" +
          '<button class="btn btn-primary" type="submit" disabled>' + rich(submitText) + ic("arrow") + "</button>" +
          '<p class="form-status" id="devis-status" role="status" aria-live="polite"></p>' +
          '<p class="form-note">' + rich(noteText) + "</p>" +
          '<div class="draft-panel" id="devis-draft-panel" hidden>' +
            "<h3>" + rich(t(f.draftTitle, lang)) + "</h3>" +
            '<p class="form-note">' + rich(t(f.success, lang)) + "</p>" +
            '<div class="cta-row" style="margin:0">' +
              '<a class="btn btn-primary" id="devis-draft-link" href="#">' + rich(t(f.openDraft, lang)) + "</a>" +
              '<button class="btn btn-ghost" id="devis-copy-button" type="button">' + rich(t(f.copyRequest, lang)) + "</button>" +
              '<a class="btn btn-ghost" id="devis-wa-link" href="' + waUrl() + '" target="_blank" rel="noopener noreferrer">' + ic("wa") + rich(t(f.sendWhatsApp, lang)) + "</a>" +
            "</div>" +
            '<p class="form-note">' + rich(t(f.fallback, lang)) + "</p>" +
            '<div class="field"><label for="devis-copy-text">' + rich(t(f.copyLabel, lang)) + '</label><textarea id="devis-copy-text" rows="8" readonly dir="auto"></textarea></div>' +
            '<p class="form-note">' + rich(t(f.directLabel, lang)) + ' <a dir="ltr" href="mailto:' + esc(ct.email) + '">' + esc(ct.email) + "</a></p>" +
          "</div>" +
        "</form>" +
        '<aside class="info">' +
          '<div class="info-item">' + ic("phone") + "<div><span>" + rich(t(b.labels.phone, lang)) + "</span><a href=\"tel:" + esc(ct.phoneRaw) + "\">" + esc(ct.phoneDisplay) + "</a><p dir=\"ltr\" style=\"font-size:13px;color:var(--muted)\">" + esc(ct.phoneIntl) + "</p></div></div>" +
          '<div class="info-item">' + ic("wa") + "<div><span>" + esc(t(C.ui.wa.label, lang)) + "</span><a dir=\"ltr\" href=\"" + waUrl() + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + esc(ct.phoneIntl) + "</a></div></div>" +
          '<div class="info-item">' + ic("mail") + "<div><span>" + rich(t(b.labels.email, lang)) + "</span><a dir=\"ltr\" href=\"mailto:" + esc(ct.email) + "\">" + esc(ct.email) + "</a></div></div>" +
          '<div class="info-item">' + ic("pin") + "<div><span>" + rich(t(b.labels.address, lang)) + "</span><p>" + rich(t(ct.address, lang)) + "</p></div></div>" +
          '<div class="info-item">' + ic("clock") + "<div><span>" + rich(t(b.labels.hours, lang)) + "</span><p>" + rich(t(ct.hours, lang)) + "</p></div></div>" +
        "</aside>" +
      "</div></section>";
    },

    appPromo: function (b) {
      return '<div class="wrap app-promo-wrap"><section class="app-promo" id="pro-devis">' +
        '<div class="app-promo-copy">' +
          '<span class="eyebrow">' + rich(t(b.eyebrow, lang)) + "</span>" +
          "<h2>" + rich(t(b.title, lang)) + "</h2>" +
          '<p class="app-promo-text">' + rich(t(b.text, lang)) + "</p>" +
          '<p class="app-promo-compare">' + rich(t(b.compare, lang)) + "</p>" +
        "</div>" +
        '<div class="app-promo-cta">' +
          '<a class="btn btn-primary" href="' + esc(C.site.proDevisUrl) + '" target="_blank" rel="noopener noreferrer">' + rich(t(b.button, lang)) + ic("arrow") + "</a>" +
          '<p class="app-promo-hint">' + rich(t(b.hint, lang)) + "</p>" +
        "</div>" +
      "</section></div>";
    },

    phead: function (b) {
      var crumb = '<div class="crumb"><a href="' + href("index.html") + '">' + rich(t(C.ui.crumbHome, lang)) + "</a>" + ic("arrow") +
        (b.crumbParent ? '<a href="' + href(b.crumbParent.slug) + '">' + rich(t(b.crumbParent.label, lang)) + "</a>" + ic("arrow") : "") +
        "<span>" + rich(t(b.crumb, lang)) + "</span></div>";
      return '<section class="phead"><div class="wrap"><div class="phead-in">' + crumb +
        '<span class="eyebrow">' + rich(t(b.eyebrow, lang)) + "</span>" +
        "<h1>" + rich(t(b.title, lang)) + "</h1>" +
        '<p class="lead">' + rich(t(b.lead, lang)) + "</p>" +
        (b.ctas ? '<div class="cta-row">' + b.ctas.map(function (c, i) {
          return '<a class="btn ' + (i === 0 ? "btn-primary" : "btn-ghost") + '" href="' + href(c.slug) + '">' + rich(t(c.label, lang)) + "</a>";
        }).join("") + "</div>" : "") +
      "</div></div></section>";
    }
  };

  function head(b) {
    return '<div class="sec-head">' +
      (b.eyebrow ? '<span class="eyebrow">' + rich(t(b.eyebrow, lang)) + "</span>" : "") +
      (b.title ? "<h2>" + rich(t(b.title, lang)) + "</h2>" : "") +
      (b.lead ? '<p class="lead">' + rich(t(b.lead, lang)) + "</p>" : "") +
    "</div>";
  }

  /* visuel du hero : schéma technique dessiné, pas de photo */
  function heroArt() {
    var xs = [40, 80, 120, 160, 200, 240, 280, 320, 360, 400].map(function (x) { return '<path d="M' + x + ' 12V288"/>'; }).join("");
    var ys = [40, 80, 120, 160, 200, 240, 280].map(function (y) { return '<path d="M12 ' + y + 'H408"/>'; }).join("");
    return '<svg viewBox="0 0 420 300" role="img" aria-hidden="true">' +
      '<rect class="art-frame" x="1" y="1" width="418" height="298" rx="10"/>' +
      '<g class="art-grid">' + xs + ys + "</g>" +
      '<path class="art-line" d="M60 220 L150 220 L150 150 L250 150 L250 90 L340 90"/>' +
      '<circle class="art-node" cx="60" cy="220" r="4.5"/>' +
      '<circle class="art-node" cx="150" cy="150" r="3.5" opacity=".7"/>' +
      '<circle class="art-node" cx="250" cy="90" r="3.5" opacity=".7"/>' +
      '<circle class="art-node" cx="340" cy="90" r="4.5"/>' +
      '<rect class="art-box" x="38" y="196" width="44" height="18" rx="4"/>' +
      '<text class="art-label" x="60" y="209">CAM</text>' +
      '<rect class="art-box" x="318" y="66" width="46" height="18" rx="4"/>' +
      '<text class="art-label" x="341" y="79">NVR</text>' +
      '<rect class="art-box" x="128" y="130" width="46" height="18" rx="4"/>' +
      '<text class="art-label" x="151" y="143">SW</text>' +
      '<g class="art-ink"><path d="M300 220h60v-30h-24"/><path d="M300 220v-26"/><circle cx="336" cy="190" r="2.5" fill="var(--art-line)" stroke="none"/></g>' +
      '<g class="art-ink"><circle cx="200" cy="200" r="26"/><path d="M200 174v-8M200 234v-8M174 200h-8M234 200h-8"/></g>' +
      "</svg>";
  }

  /* ---------- formulaire ---------- */
  function wireForm() {
    var form = document.getElementById("devis");
    if (!form) return;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var page = C.pages.contact[lang] || C.pages.contact.fr;
    var blk = page.blocks.filter(function (x) { return x.type === "contact"; })[0];
    var f = blk.form;
      var status = document.getElementById("form-status");
      var data = new FormData(form);
      var get = function (k) { return (data.get(k) || "").toString().trim(); };
      var missing = [], wrong = [];
      if (!get("nom")) missing.push(t(f.name, lang));
      if (!get("tel")) missing.push(t(f.phone, lang));
      if (!get("message")) missing.push(t(f.message, lang));
      checkContact(get, f, wrong);
      if (missing.length || wrong.length) { status.textContent = formProblem(missing, wrong, f); return; }
      var lines = [
        t(f.emailBodyIntro, lang),
        "",
        t(f.name, lang) + " : " + get("nom"),
        t(f.phone, lang) + " : " + get("tel"),
        get("email") ? t(f.email, lang) + " : " + get("email") : "",
        get("societe") ? t(f.company, lang) + " : " + get("societe") : "",
        t(f.service, lang) + " : " + get("service"),
        "",
        get("message")
      ].filter(function (l) { return l !== ""; }).join("\n");
      var url = "mailto:" + C.site.contact.email +
        "?subject=" + encodeURIComponent(t(f.emailSubject, lang)) +
        "&body=" + encodeURIComponent(lines);
      status.textContent = t(f.success, lang);
      var panel = document.getElementById("contact-draft-panel");
      var copyText = document.getElementById("contact-copy-text");
      if (copyText) copyText.value = lines;
      if (panel) panel.hidden = false;
      window.location.href = url;
    });
    var copyBtn = document.getElementById("contact-copy-button");
    var copyArea = document.getElementById("contact-copy-text");
    var dpage = C.pages.devis[lang] || C.pages.devis.fr;
    var dform = dpage.blocks.filter(function (x) { return x.type === "devis"; })[0].form;
    if (copyBtn && copyArea) {
      copyBtn.addEventListener("click", function () {
        var statusEl = document.getElementById("form-status");
        function showManual() {
          copyArea.focus();
          copyArea.select();
          if (statusEl) statusEl.textContent = t(dform.copyManual, lang);
        }
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(copyArea.value).then(function () {
            if (statusEl) statusEl.textContent = t(dform.copied, lang);
          }).catch(showManual);
        } else {
          showManual();
        }
      });
    }
  }

  function wireDevis() {
    var form = document.getElementById("devis-form");
    if (!form) return;
    var page = C.pages.devis[lang] || C.pages.devis.fr;
    var blk = page.blocks.filter(function (x) { return x.type === "devis"; })[0];
    var f = blk.form;
    var status = document.getElementById("devis-status");
    var panel = document.getElementById("devis-draft-panel");
    var emailLink = document.getElementById("devis-draft-link");
    var copyText = document.getElementById("devis-copy-text");
    var copyButton = document.getElementById("devis-copy-button");
    var waLink = document.getElementById("devis-wa-link");
    var btn = form.querySelector('button[type="submit"]');
    // Keep the hosted path available, but do not use it until the owner has confirmed activation.
    var formSubmitEndpoint = "https://formsubmit.co/dfd2bfb6bbe36637c7f46081b21713ed";
    var next = location.origin + location.pathname + "?lang=" + lang + "&envoi=ok";
    function setHidden(name, value) {
      var input = form.querySelector('[name="' + name + '"]');
      if (!input) {
        input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        form.appendChild(input);
      }
      input.value = value;
    }
    if (FORM_SUBMIT_ACTIVE && new URLSearchParams(location.search).get("envoi") === "ok") {
      status.textContent = t(f.sent, lang);
      form.reset();
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (form.getAttribute("data-sending") === "true") return;
      var data = new FormData(form);
      var get = function (k) { return (data.get(k) || "").toString().trim(); };
      var missing = [], wrong = [];
      if (!get("Nom")) missing.push(t(f.name, lang));
      if (!get("Telephone")) missing.push(t(f.phone, lang));
      if (!get("Message")) missing.push(t(f.message, lang));
      checkContact(get, f, wrong);
      if (missing.length || wrong.length) {
        status.textContent = formProblem(missing, wrong, f);
        return;
      }
      if (FORM_SUBMIT_ACTIVE) {
        form.setAttribute("data-sending", "true");
        if (btn) btn.disabled = true;
        status.textContent = t(f.sending, lang);
        form.setAttribute("method", "post");
        form.setAttribute("action", formSubmitEndpoint);
        setHidden("_subject", t(f.emailSubject, lang));
        setHidden("_template", "table");
        setHidden("_captcha", "false");
        setHidden("_next", next);
        setHidden("_honey", "");
        form.submit();
        return;
      }
      var domains = data.getAll("Domaines").map(function (v) { return String(v).trim(); }).filter(Boolean);
      var lines = [
        t(f.emailBodyIntro, lang),
        "",
        t(f.name, lang) + " : " + get("Nom"),
        t(f.phone, lang) + " : " + get("Telephone"),
        get("E-mail") ? t(f.email, lang) + " : " + get("E-mail") : "",
        get("Societe") ? t(f.company, lang) + " : " + get("Societe") : "",
        get("Ville") ? t(f.city, lang) + " : " + get("Ville") : "",
        t(f.siteType, lang) + " : " + get("Type de site"),
        t(f.systems, lang) + " : " + (domains.length ? domains.join(", ") : "—"),
        t(f.timing, lang) + " : " + get("Delai"),
        "",
        t(f.message, lang) + " :",
        get("Message")
      ].filter(function (line) { return line !== ""; }).join("\n");
      var mailto = "mailto:" + C.site.contact.email +
        "?subject=" + encodeURIComponent(t(f.emailSubject, lang)) +
        "&body=" + encodeURIComponent(lines);
      if (copyText) copyText.value = lines;
      if (emailLink) emailLink.href = mailto;
      if (waLink) waLink.href = waUrl(lines);
      if (panel) {
        panel.hidden = false;
        panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      status.textContent = t(f.readyStatus, lang);
    });
    if (btn) btn.disabled = false;
    if (copyButton && copyText) {
      copyButton.addEventListener("click", function () {
        function showManualCopy() {
          copyText.focus();
          copyText.select();
          status.textContent = t(f.copyManual, lang);
        }
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(copyText.value).then(function () {
            status.textContent = t(f.copied, lang);
          }).catch(showManualCopy);
        } else {
          showManualCopy();
        }
      });
    }
  }

  /* ---------- bandeau hors ligne ---------- */
  function wireOffline() {
    var host = document.getElementById("main");
    if (!host || !host.parentNode) return;
    var bar = document.createElement("div");
    bar.className = "offline-bar";
    bar.setAttribute("role", "status");
    bar.textContent = t(C.ui.offline, lang);
    bar.hidden = true;
    host.parentNode.insertBefore(bar, host);
    var off = (typeof navigator !== "undefined" && navigator.onLine === false);
    function sync() { bar.hidden = !off; }
    window.addEventListener("offline", function () { off = true; sync(); });
    window.addEventListener("online", function () { off = false; sync(); });
    sync();
  }

  /* ---------- rendu ---------- */
  // La couleur de la barre du navigateur suit le thème actif, sinon elle reste sombre sur un site clair.
  function syncThemeColor() {
    var m = document.querySelector('meta[name="theme-color"]');
    if (!m) return;
    var bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
    if (bg) m.setAttribute("content", bg);
  }

  function render() {
    var html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    syncThemeColor();

    var page = C.pages[pageId] || C.pages.home;
    var p = page[lang] || page.fr;
    document.title = p.seo.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", p.seo.description);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", p.seo.description);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", p.seo.title);
    var ogl = document.querySelector('meta[property="og:locale"]');
    if (ogl) ogl.setAttribute("content", { fr: "fr_FR", ar: "ar_MA", en: "en_US" }[lang] || "fr_FR");

    document.getElementById("site-header").innerHTML = renderHeader();
    document.getElementById("site-footer").innerHTML = renderFooter();

    var main = document.getElementById("main");
    main.innerHTML = p.blocks.map(function (b) {
      var fn = RENDER[b.type];
      return fn ? fn(b) : "";
    }).join("");

    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
    var tb = document.querySelector(".theme-btn");
    if (tb) tb.addEventListener("click", function () {
      var next = theme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("zy-theme", next); } catch (e) {}
      syncThemeColor();
      tb.innerHTML = ic(next === "dark" ? "sun" : "moon");
    });
    var burger = document.querySelector(".burger");
    var nav = document.getElementById("nav");
    function setMenu(open) {
      nav.setAttribute("data-open", String(open));
      burger.setAttribute("aria-expanded", String(open));
      burger.innerHTML = ic(open ? "close" : "menu");
      burger.setAttribute("aria-label", esc(t(open ? C.ui.menuClose : C.ui.menuLabel, lang)));
    }
    if (burger && nav) {
      burger.addEventListener("click", function () {
        setMenu(nav.getAttribute("data-open") !== "true");
      });
      // Fermer au clavier (Échap) et en touchant ailleurs que dans le menu.
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.getAttribute("data-open") === "true") { setMenu(false); burger.focus(); }
      });
      document.addEventListener("click", function (e) {
        if (nav.getAttribute("data-open") !== "true") return;
        if (burger.contains(e.target) || nav.contains(e.target)) return;
        setMenu(false);
      });
    }
    wireForm();
    wireDevis();
    wireOffline();
    // Hors ligne : le site reste consultable grâce au service worker (voir sw.js).
    if (typeof navigator !== "undefined" && "serviceWorker" in navigator && location.protocol === "https:") {
      try { navigator.serviceWorker.register(base + "sw.js"); } catch (e) {}
    }
  }

  function theme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function setLang(l) {
    if (l === lang) return;
    lang = l;
    try { localStorage.setItem(LS_KEY, l); } catch (e) {}
    var url = new URL(location.href);
    url.searchParams.set("lang", l);
    history.replaceState(null, "", url);
    render();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  lang = detectLang();
  render();
})();
