/* =====================================================================
   SCRIPT PRINCIPAL — Portfolio Yassine Belakoul
   ---------------------------------------------------------------------
   Rôle : lire les fichiers de données (js/data/*.js) et afficher le
   contenu de chaque section, puis gérer les interactions :
   thème, menu mobile, effet « tapé », filtres, modale, mini-terminal,
   apparition au défilement, barre de progression, retour en haut,
   copie de l'e-mail et un petit easter egg.
   JavaScript « vanilla » : aucun framework, aucune étape de build.
   ===================================================================== */
(function () {
  "use strict";

  // Indique au CSS que JavaScript est actif
  document.documentElement.classList.add("js");

  const D = window.PORTFOLIO || {};
  const $ = (sel) => document.querySelector(sel);

  // L'utilisateur a-t-il demandé moins d'animations ?
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------
     Outils
     --------------------------------------------------------------- */

  // Échappe le texte pour éviter d'injecter du HTML par erreur
  function esc(txt) {
    return String(txt)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // Marqueur visible pour une information manquante
  function todo(precision) {
    return '<span class="todo">[À COMPLÉTER' + (precision ? " : " + esc(precision) : "") + "]</span>";
  }

  // Valeur texte ou « À compléter »
  function val(v, precision) {
    return v ? esc(v) : todo(precision);
  }

  // Liste à puces, ou « À compléter » si elle est vide
  function liste(tab, precision, classe) {
    if (!tab || !tab.length) return "<p>" + todo(precision) + "</p>";
    return '<ul class="' + (classe || "") + '">' + tab.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>";
  }

  // Petit message éphémère en bas de l'écran
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // Lien vers un document : actif s'il existe, sinon bouton grisé « à compléter »
  function lienDoc(chemin, texte) {
    if (chemin) return '<a class="btn" href="' + esc(chemin) + '" target="_blank" rel="noopener">' + esc(texte) + " (PDF)</a>";
    return '<span class="btn" aria-disabled="true">' + esc(texte) + " " + todo() + "</span>";
  }

  /* ---------------------------------------------------------------
     1. Thème sombre / clair (mémorisé dans localStorage)
     --------------------------------------------------------------- */
  const btnTheme = $("#theme-toggle");

  function appliquerTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const clair = theme === "light";
    btnTheme.setAttribute("aria-pressed", String(clair));
    btnTheme.querySelector(".theme-label").textContent = clair ? "Thème sombre" : "Thème clair";
    btnTheme.querySelector(".theme-icon").textContent = clair ? "☾" : "☀";
    btnTheme.setAttribute("aria-label", clair ? "Passer au thème sombre" : "Passer au thème clair");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", clair ? "#f5f7f9" : "#0b1016");
  }

  function basculerTheme() {
    const actuel = document.documentElement.getAttribute("data-theme");
    const nouveau = actuel === "light" ? "dark" : "light";
    appliquerTheme(nouveau);
    try { localStorage.setItem("theme", nouveau); } catch (e) { /* stockage indisponible */ }
    return nouveau;
  }

  appliquerTheme(document.documentElement.getAttribute("data-theme") || "dark");
  btnTheme.addEventListener("click", basculerTheme);

  /* ---------------------------------------------------------------
     2. Menu burger (mobile)
     --------------------------------------------------------------- */
  const burger = $("#burger");
  const menu = $("#menu");

  function fermerMenu() {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.querySelector(".sr-only").textContent = "Ouvrir le menu";
  }
  burger.addEventListener("click", () => {
    const ouvert = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(ouvert));
    burger.querySelector(".sr-only").textContent = ouvert ? "Fermer le menu" : "Ouvrir le menu";
  });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) fermerMenu(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) { fermerMenu(); burger.focus(); }
  });

  /* ---------------------------------------------------------------
     3. ACCUEIL
     --------------------------------------------------------------- */
  function afficherAccueil() {
    const p = D.profil || {};
    $("#hero-nom").textContent = p.nom || "Yassine Belakoul";
    $("#hero-statut").textContent = "> " + (p.statut || "");
    $("#hero-titre").innerHTML = val(p.titre, "titre");
    $("#hero-lieu").textContent = p.localisation ? "📍 " + p.localisation : "";

    // Photo ou initiales
    const photo = $("#hero-photo");
    if (p.photo) {
      photo.innerHTML = '<img src="' + esc(p.photo) + '" alt="">';
      photo.removeAttribute("aria-hidden");
      photo.querySelector("img").alt = "Photo de " + (p.nom || "");
    } else {
      photo.textContent = "YB";
    }

    // Boutons
    const a = [];
    a.push(p.cv
      ? '<a class="btn btn-primary" href="' + esc(p.cv) + '" download>⤓ Télécharger mon CV</a>'
      : '<span class="btn" aria-disabled="true">CV ' + todo() + "</span>");
    a.push('<a class="btn" href="#contact">✉ Me contacter</a>');
    a.push(p.github
      ? '<a class="btn" href="' + esc(p.github) + '" target="_blank" rel="noopener">GitHub</a>'
      : '<span class="btn" aria-disabled="true">GitHub ' + todo() + "</span>");
    a.push(p.linkedin
      ? '<a class="btn" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>'
      : '<span class="btn" aria-disabled="true">LinkedIn ' + todo() + "</span>");
    $("#hero-actions").innerHTML = a.join("");

    // Accroche : effet « tapé » (désactivé si animations réduites)
    const cible = $("#hero-accroche");
    const texte = p.accroche || "";
    cible.setAttribute("aria-label", texte);
    if (reduceMotion) { cible.textContent = texte; return; }
    let i = 0;
    (function taper() {
      cible.textContent = texte.slice(0, i);
      if (i++ < texte.length) setTimeout(taper, 35);
    })();
  }

  /* ---------------------------------------------------------------
     4. PARCOURS
     --------------------------------------------------------------- */
  function afficherParcours() {
    const P = D.parcours || { formations: [], autresExperiences: [] };
    $("#parcours-formations").innerHTML = P.formations.map((f) =>
      "<li>" +
        '<span class="periode">' + val(f.periode) + "</span>" +
        "<h3>" + val(f.diplome) + "</h3>" +
        '<p class="muted">' + val(f.etablissement) + "</p>" +
        (f.detail ? "<p>" + esc(f.detail) + "</p>" : "") +
      "</li>").join("");

    $("#parcours-autres").innerHTML = P.autresExperiences.map((x) =>
      '<article class="card">' +
        "<h3>" + esc(x.structure) + "</h3>" +
        '<p class="stage-meta">' + esc(x.poste) + " · " + esc(x.duree) + "</p>" +
        "<p>" + esc(x.description) + "</p>" +
        liste(x.savoirEtre, "", "tags") +
      "</article>").join("");
  }

  /* ---------------------------------------------------------------
     5. STAGES
     --------------------------------------------------------------- */
  function afficherStages() {
    $("#stages-liste").innerHTML = (D.stages || []).map((s) =>
      '<article class="card">' +
        "<h3>" + val(s.entreprise, "entreprise") + (s.poste ? " — " + esc(s.poste) : "") + "</h3>" +
        '<p class="stage-meta">' + val(s.annee, "année de stage") + " · " + val(s.periode, "dates") + " · " + val(s.duree) + "</p>" +
        '<p class="label">Missions</p>' + liste(s.missions, "missions") +
        '<p class="label">Technologies</p>' + liste(s.technologies, "outils utilisés", "tags") +
        '<p class="label">Compétences mises en œuvre</p>' + liste(s.competences, "compétences") +
        lienDoc(s.doc, "Documentation de stage") +
      "</article>").join("");
  }

  /* ---------------------------------------------------------------
     6. RÉALISATIONS : cartes, filtres, fenêtre modale
     --------------------------------------------------------------- */
  const CATEGORIES = ["Réseau", "Système", "Sécurité", "Virtualisation", "Web"];
  const reals = D.realisations || [];

  function afficherRealisations() {
    // Cartes
    $("#real-liste").innerHTML = reals.map((r, i) =>
      '<article class="card real-card" data-cats="' + esc((r.categories || []).join("|")) + '">' +
        "<div>" + (r.categories || []).map((c) => '<span class="badge b-cat">' + esc(c) + "</span> ").join("") +
          (r.aConfirmer ? '<span class="badge b-draft">brouillon</span>' : "") + "</div>" +
        "<h3>" + esc(r.titre) + "</h3>" +
        '<p class="stage-meta">' + val(r.cadre) + (r.periode ? " · " + esc(r.periode) : "") + "</p>" +
        "<p>" + val(r.resume, "résumé") + "</p>" +
        '<button type="button" class="btn" data-real="' + i + '">Voir la fiche</button>' +
      "</article>").join("");

    // Filtres
    const filtres = ["Tout"].concat(CATEGORIES);
    $("#real-filtres").innerHTML = filtres.map((c, i) =>
      '<button type="button" aria-pressed="' + (i === 0) + '" data-filtre="' + esc(c) + '">' + esc(c) + "</button>").join("");

    $("#real-filtres").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      filtrerRealisations(b.dataset.filtre);
    });

    // Ouverture de la modale
    $("#real-liste").addEventListener("click", (e) => {
      const b = e.target.closest("[data-real]");
      if (b) ouvrirFiche(Number(b.dataset.real), b);
    });
  }

  function filtrerRealisations(cat) {
    document.querySelectorAll("#real-filtres button").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.filtre === cat)));
    let n = 0;
    document.querySelectorAll(".real-card").forEach((card) => {
      const ok = cat === "Tout" || card.dataset.cats.split("|").includes(cat);
      card.hidden = !ok;
      if (ok) n++;
    });
    $("#real-compte").textContent = n + " réalisation(s) affichée(s)";
  }

  const modal = $("#modal");
  let declencheur = null;

  function ouvrirFiche(i, bouton) {
    const r = reals[i];
    if (!r) return;
    declencheur = bouton;
    $("#modal-titre").textContent = r.titre;
    const bloc = (titre, contenu) => '<p class="label">' + titre + "</p>" + contenu;
    $("#modal-corps").innerHTML =
      '<p class="stage-meta">' + val(r.cadre) + " · " + val(r.periode, "période") + "</p>" +
      bloc("Contexte", "<p>" + val(r.contexte) + "</p>") +
      bloc("Besoin", "<p>" + val(r.besoin) + "</p>") +
      bloc("Mon rôle", "<p>" + val(r.role) + "</p>") +
      bloc("Objectifs", liste(r.objectifs)) +
      bloc("Environnement technique / outils", liste(r.environnement, "", "tags")) +
      bloc("Étapes", liste(r.etapes)) +
      bloc("Difficultés rencontrées", liste(r.difficultes)) +
      bloc("Résultat", liste(r.resultats)) +
      bloc("Compétences BTS couvertes", liste(r.competences)) +
      '<p style="margin-top:1rem">' + lienDoc(r.doc, "Documentation") + "</p>";

    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", ""); // navigateur très ancien
    $("#modal-fermer").focus();
  }

  function fermerFiche() {
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  }
  $("#modal-fermer").addEventListener("click", fermerFiche);
  // Clic sur le fond sombre = fermeture
  modal.addEventListener("click", (e) => { if (e.target === modal) fermerFiche(); });
  // Le focus revient sur le bouton qui a ouvert la fiche
  modal.addEventListener("close", () => { if (declencheur) declencheur.focus(); });

  /* ---------------------------------------------------------------
     7. COMPÉTENCES (niveaux visuels sobres, sans pourcentage)
     --------------------------------------------------------------- */
  const NIVEAUX = { "Notions": 1, "Pratique": 2, "Maîtrise": 3 };

  function jauge(niveau) {
    const n = NIVEAUX[niveau] || 0;
    let h = '<span class="lvl" aria-hidden="true">';
    for (let k = 1; k <= 3; k++) h += '<span class="' + (k <= n ? "on" : "") + '"></span>';
    return h + "</span>";
  }

  function afficherCompetences() {
    const C = D.competences || { domaines: [], langues: [], savoirEtre: [] };
    $("#comp-domaines").innerHTML = C.domaines.map((d) =>
      '<article class="card"><h3>' + esc(d.nom) + "</h3>" +
        (d.items.length ? d.items.map((it) =>
          '<div class="skill"><span>' + esc(it.nom) + "</span>" +
          '<span class="lvl-wrap" style="display:flex;gap:.5rem;align-items:center">' + jauge(it.niveau) +
          '<span class="lvl-txt">' + val(it.niveau, "niveau") + "</span></span></div>").join("")
          : "<p>" + todo() + "</p>") +
      "</article>").join("");

    $("#comp-langues").innerHTML = C.langues.map((l) =>
      "<li><strong>" + esc(l.nom) + "</strong> — " + esc(l.niveau) + "</li>").join("");
    $("#comp-savoir").innerHTML = C.savoirEtre.map((s) => "<li>" + esc(s) + "</li>").join("");
  }

  /* ---------------------------------------------------------------
     8. VEILLE
     --------------------------------------------------------------- */
  function badgeNature(n) {
    const cls = n === "Annonce" ? "b-annonce" : n === "Analyse" ? "b-analyse" : "b-fait";
    return '<span class="badge ' + cls + '">' + esc(n) + "</span>";
  }

  // Formate une date ISO (2026-09-22 → 22/09/2026 ; 2026-02 → 02/2026)
  function dateFr(d) {
    const p = String(d).split("-");
    return p.reverse().join("/");
  }

  function lienSource(cle) {
    const s = (D.veille.sources || {})[cle];
    if (!s) return "";
    return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.site) + "</a> (" + esc(s.date) + ")";
  }

  function afficherVeille() {
    const V = D.veille;
    if (!V) return;

    // Question de veille
    $("#veille-question").innerHTML =
      '<p class="label">Question de veille</p><p><strong>' + esc(V.question) + "</strong></p>" +
      '<p class="muted small mono">Veille réalisée en ' + esc(V.dateVeille) + " · mots-clés : " + V.methodologie.motsCles.map(esc).join(", ") + "</p>";

    // Méthodologie
    const M = V.methodologie;
    $("#veille-methode").innerHTML =
      '<div class="card"><h3>Outils</h3><ul class="plain">' +
        M.outils.map((o) => "<li><strong>" + esc(o.nom) + "</strong> — " + esc(o.usage) + "</li>").join("") +
      '</ul><p class="label">Fréquence</p><p>' + esc(M.frequence) + "</p></div>" +
      '<div class="card"><h3>Tri et vérification</h3><p class="label">Tri</p>' + liste(M.tri) +
      '<p class="label">Vérification des sources</p>' + liste(M.verification) + "</div>";

    // Frise chronologique (du plus ancien au plus récent)
    $("#frise").innerHTML = V.frise.map((e) =>
      '<li data-cat="' + esc(e.categorie) + '"><details>' +
        "<summary>" +
          '<span class="date">' + esc(dateFr(e.date)) + "</span>" +
          '<span class="evt">' + esc(e.titre) + "</span>" +
          '<span class="badge b-cat">' + esc(e.categorie) + "</span>" + badgeNature(e.nature) +
        "</summary>" +
        '<div class="detail"><p>' + esc(e.resume) + '</p><p class="src">Source : ' +
          e.sources.map(lienSource).join(" · ") + "</p></div>" +
      "</details></li>").join("");

    $("#frise-filtres").innerHTML = ["Toutes"].concat(V.categories).map((c, i) =>
      '<button type="button" aria-pressed="' + (i === 0) + '" data-filtre="' + esc(c) + '">' + esc(c) + "</button>").join("");
    $("#frise-filtres").addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      document.querySelectorAll("#frise-filtres button").forEach((x) =>
        x.setAttribute("aria-pressed", String(x === b)));
      document.querySelectorAll("#frise li").forEach((li) => {
        li.hidden = !(b.dataset.filtre === "Toutes" || li.dataset.cat === b.dataset.filtre);
      });
    });

    // Fiches thématiques
    $("#veille-fiches").innerHTML = V.fiches.map((f) =>
      "<details><summary>" + esc(f.titre) + '</summary><div class="fiche-body">' +
        f.blocs.map((b) =>
          '<div class="bloc">' + badgeNature(b.nature) + " " + esc(b.texte) +
          (b.sources ? '<p class="src">Sources : ' + b.sources.map(lienSource).join(" · ") + "</p>" : "") +
          "</div>").join("") +
      "</div></details>").join("");

    // Relevés datés
    $("#veille-releves").innerHTML = V.releves.map((r) => {
      const lignes = r.entrees.map((en) => {
        const s = V.sources[en.source] || {};
        return "<tr><td>" + esc(r.dateCollecte) + "</td><td>" + esc(s.date || "") + "</td>" +
          '<td><a href="' + esc(s.url || "#") + '" target="_blank" rel="noopener">' + esc(s.titre || "") + "</a><br><span class=\"muted small\">" + esc(s.site || "") + "</span></td>" +
          "<td>" + esc(en.fiabilite) + "</td><td>" + esc(en.resume) + "</td></tr>";
      }).join("");
      const sy = r.synthese;
      const reflexion = /À COMPLÉTER/.test(sy.reflexion) ? todo("ton avis personnel") : esc(sy.reflexion);
      return '<article class="card releve"><h3>Relevé n°' + r.numero + " — collecté le " + esc(r.dateCollecte) + "</h3>" +
        '<div class="table-wrap"><table><thead><tr><th scope="col">Collecte</th><th scope="col">Article</th><th scope="col">Source</th><th scope="col">Fiabilité</th><th scope="col">Résumé (mes mots)</th></tr></thead><tbody>' +
        lignes + "</tbody></table></div>" +
        '<p class="label">Ce que j\'ai appris</p><p>' + esc(sy.appris) + "</p>" +
        '<p class="label">Ma réflexion</p><p>' + reflexion + "</p>" +
        '<p class="label">À surveiller</p>' + liste(sy.surveiller) +
      "</article>";
    }).join("");

    // Conclusion personnelle
    $("#veille-conclusion").innerHTML = V.conclusion
      ? "<p>" + esc(V.conclusion) + "</p>"
      : "<p>" + todo("synthèse personnelle et conclusion, à rédiger avec mes propres mots") + "</p>";

    // Bibliographie (triée par site puis titre)
    const biblio = Object.values(V.sources).slice().sort((a, b) => a.site.localeCompare(b.site, "fr") || a.titre.localeCompare(b.titre, "fr"));
    $("#veille-biblio").innerHTML = biblio.map((s) =>
      "<li>« " + esc(s.titre) + " », <em>" + esc(s.site) + "</em>, " + esc(s.date) +
      '. <a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.url) + "</a></li>").join("");
  }

  /* ---------------------------------------------------------------
     9. TABLEAU DE SYNTHÈSE E5
     --------------------------------------------------------------- */
  function afficherSynthese() {
    const S = D.synthese || {};
    const zone = $("#synthese-zone");
    if (S.pdf) {
      zone.innerHTML =
        '<p><a class="btn btn-primary" href="' + esc(S.pdf) + '" download>⤓ Télécharger le tableau de synthèse (PDF)</a></p>' +
        '<object class="pdf-frame" data="' + esc(S.pdf) + '" type="application/pdf" aria-label="Aperçu du tableau de synthèse E5">' +
          '<p>Aperçu indisponible dans ce navigateur. <a href="' + esc(S.pdf) + '">Ouvrir le PDF</a>.</p>' +
        "</object>";
    } else {
      zone.innerHTML = '<div class="card"><p>' + todo("PDF officiel du tableau de synthèse E5, session " + (S.session || "2027")) + "</p>" +
        '<p class="muted small">À déposer dans <code>assets/docs/</code> puis à déclarer dans <code>js/data/profil.js</code>.</p></div>';
    }
  }

  /* ---------------------------------------------------------------
     10. CONTACT (copie de l'e-mail + formulaire mailto)
     --------------------------------------------------------------- */
  function afficherContact() {
    const p = D.profil || {};
    $("#contact-infos").innerHTML =
      "<h3>Coordonnées</h3>" +
      '<p class="label">E-mail</p><div class="copy-row"><a href="mailto:' + esc(p.email) + '">' + esc(p.email) + "</a>" +
        '<button type="button" class="btn" id="copier-email">Copier</button></div>' +
      '<p class="label">Localisation</p><p>' + val(p.localisation) + "</p>" +
      '<p class="label">Réseaux</p><ul class="plain">' +
        "<li>LinkedIn : " + (p.linkedin ? '<a href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">' + esc(p.linkedin) + "</a>" : todo("lien")) + "</li>" +
        "<li>GitHub : " + (p.github ? '<a href="' + esc(p.github) + '" target="_blank" rel="noopener">' + esc(p.github) + "</a>" : todo("lien")) + "</li>" +
      "</ul>";

    $("#copier-email").addEventListener("click", () => copierEmail(p.email));

    // Formulaire : on construit un lien mailto propre (sujet + corps)
    const form = $("#contact-form");
    form.setAttribute("action", "mailto:" + p.email);
    form.addEventListener("submit", (e) => {
      if (!form.checkValidity()) return; // le navigateur affiche les erreurs
      e.preventDefault();
      const nom = $("#f-nom").value.trim();
      const objet = $("#f-objet").value.trim();
      const msg = $("#f-message").value.trim();
      window.location.href = "mailto:" + p.email +
        "?subject=" + encodeURIComponent(objet) +
        "&body=" + encodeURIComponent(msg + "\n\n— " + nom);
    });
  }

  function copierEmail(email) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(() => toast("Adresse copiée ✔"), () => toast(email));
    } else {
      toast(email); // pas de presse-papiers : on affiche l'adresse
    }
  }

  /* ---------------------------------------------------------------
     11. MINI-TERMINAL
     --------------------------------------------------------------- */
  const SECTIONS = {
    accueil: "#accueil", parcours: "#parcours", stages: "#stages",
    realisations: "#realisations", competences: "#competences",
    veille: "#veille", synthese: "#synthese", e5: "#synthese", contact: "#contact"
  };
  const out = $("#terminal-out");
  const input = $("#terminal-input");
  const historique = [];
  let posHisto = 0;

  function ecrire(texte, classe) {
    const ligne = document.createElement("div");
    if (classe) ligne.className = classe;
    ligne.textContent = texte;
    out.appendChild(ligne);
    out.scrollTop = out.scrollHeight;
  }

  function allerA(id) {
    const el = document.querySelector(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    history.replaceState(null, "", id);
  }

  function executer(brut) {
    const cmd = brut.trim();
    ecrire("yb@sio:~$ " + cmd, "cmd");
    if (!cmd) return;
    const [nom, ...args] = cmd.toLowerCase().split(/\s+/);
    const arg = args.join(" ");

    switch (nom) {
      case "help":
        ecrire("Commandes disponibles :\n" +
          "  whoami            qui suis-je ?\n" +
          "  cd <section>      aller à une section (" + Object.keys(SECTIONS).filter((k) => k !== "e5").join(", ") + ")\n" +
          "  ls realisations   lister mes réalisations\n" +
          "  cat cv            ouvrir mon CV (PDF)\n" +
          "  theme             changer de thème\n" +
          "  clear             effacer la console", "ok");
        break;
      case "whoami":
        ecrire((D.profil.nom || "") + " — " + (D.profil.statut || ""), "ok");
        break;
      case "cd": {
        const cible = SECTIONS[arg.replace(/[\/.~]/g, "")];
        if (!arg || arg === "~" || arg === "/") { allerA("#accueil"); break; }
        if (cible) { ecrire("→ " + arg, "ok"); allerA(cible); }
        else ecrire("cd: " + arg + " : section introuvable (essaie « help »)", "err");
        break;
      }
      case "ls":
        if (arg.startsWith("real")) {
          reals.forEach((r) => ecrire("  " + r.id + "   [" + (r.categories || []).join(", ") + "]", "ok"));
          allerA("#realisations");
        } else {
          ecrire(Object.keys(SECTIONS).filter((k) => k !== "e5").join("  "), "ok");
        }
        break;
      case "cat":
        if (arg === "cv" && D.profil.cv) { ecrire("Ouverture du CV…", "ok"); window.open(D.profil.cv, "_blank", "noopener"); }
        else ecrire("cat: " + (arg || "?") + " : fichier introuvable", "err");
        break;
      case "theme":
        ecrire("Thème : " + (basculerTheme() === "light" ? "clair" : "sombre"), "ok");
        break;
      case "clear":
        out.textContent = "";
        break;
      case "sudo":
        // Easter egg discret
        ecrire("[sudo] mot de passe pour visiteur : ********\nvisiteur n'apparaît pas dans le fichier sudoers. Cet incident sera signalé… au jury 😉", "err");
        break;
      default:
        ecrire(nom + " : commande introuvable (tape « help »)", "err");
    }
  }

  $("#terminal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value;
    if (v.trim()) { historique.push(v); posHisto = historique.length; }
    executer(v);
    input.value = "";
  });
  // Flèches haut/bas : historique des commandes
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && posHisto > 0) { posHisto--; input.value = historique[posHisto]; e.preventDefault(); }
    if (e.key === "ArrowDown") {
      posHisto = Math.min(historique.length, posHisto + 1);
      input.value = historique[posHisto] || "";
      e.preventDefault();
    }
  });
  ecrire("Bienvenue. Tape « help » pour voir les commandes.", "ok");

  /* ---------------------------------------------------------------
     12. Défilement : apparition, progression, retour en haut, menu actif
     --------------------------------------------------------------- */
  function initDefilement() {
    // Apparition des sections
    const sections = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      sections.forEach((s) => s.classList.add("visible"));
    } else {
      const obs = new IntersectionObserver((entrees) => {
        entrees.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
        });
      }, { threshold: 0.08 });
      sections.forEach((s) => obs.observe(s));
    }

    // Lien du menu correspondant à la section visible
    const liens = document.querySelectorAll(".menu a");
    if ("IntersectionObserver" in window) {
      const obsMenu = new IntersectionObserver((entrees) => {
        entrees.forEach((en) => {
          if (!en.isIntersecting) return;
          liens.forEach((a) => {
            if (a.getAttribute("href") === "#" + en.target.id) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      document.querySelectorAll("main section[id]").forEach((s) => obsMenu.observe(s));
    }

    // Barre de progression + bouton retour en haut
    const barre = $("#progress-bar");
    const haut = $("#to-top");
    function majScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      barre.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
      haut.classList.toggle("visible", window.scrollY > 600);
    }
    window.addEventListener("scroll", majScroll, { passive: true });
    majScroll();
  }

  /* ---------------------------------------------------------------
     13. Easter egg : code Konami (↑ ↑ ↓ ↓ ← → ← → b a)
     --------------------------------------------------------------- */
  const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let posK = 0;
  document.addEventListener("keydown", (e) => {
    posK = (e.key === KONAMI[posK]) ? posK + 1 : (e.key === KONAMI[0] ? 1 : 0);
    if (posK === KONAMI.length) {
      posK = 0;
      toast("ACCESS GRANTED — root@sio : ping jury… 64 bytes, time=0.42 ms ✔");
    }
  });

  /* ---------------------------------------------------------------
     Lancement
     --------------------------------------------------------------- */
  // Chaque section est protégée : une erreur dans l'une n'empêche pas les autres
  [afficherAccueil, afficherParcours, afficherStages, afficherRealisations,
   afficherCompetences, afficherVeille, afficherSynthese, afficherContact, initDefilement]
    .forEach((f) => { try { f(); } catch (err) { console.error("Erreur dans " + f.name, err); } });

  $("#annee").textContent = new Date().getFullYear();
})();
