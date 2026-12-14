/* =====================================================================
   DONNÉES : PROFIL (accueil + contact)
   ---------------------------------------------------------------------
   Modifie uniquement les valeurs entre guillemets.
   Une valeur vide ("") s'affiche automatiquement « [À COMPLÉTER] »
   sur le site : on n'invente jamais une information manquante.
   ===================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

PORTFOLIO.profil = {
  nom: "Yassine Belakoul",
  // Titre affiché sous le nom
  titre: "Étudiant en BTS SIO option SISR — administration systèmes, réseaux et cybersécurité",
  // Petit statut façon « console »
  statut: "Étudiant BTS SIO SISR — 2e année (session 2027)",
  // Accroche tapée façon terminal sur l'accueil
  accroche: "Je m'intéresse à la cybersécurité et à l'administration des systèmes et des réseaux.",
  // Pas d'adresse postale ni de téléphone sur un site public !
  localisation: "Asnières-sur-Seine (92) — Île-de-France",
  email: "yassine.belakoul.pro@gmail.com",

  // Liens à compléter (laisser "" tant qu'ils n'existent pas)
  github: "",   // ex. "https://github.com/ton-pseudo"
  linkedin: "", // ex. "https://www.linkedin.com/in/ton-profil"

  // CV en PDF (dans assets/docs/). Pense à publier une version SANS numéro de téléphone.
  cv: "assets/docs/CV_Belakoul_Yassine.pdf",

  // Photo (dans assets/img/). Laisser "" pour afficher les initiales.
  photo: ""
};

/* Tableau de synthèse E5 : chemin du PDF officiel rempli (dans assets/docs/).
   Laisser "" tant que le document n'est pas ajouté. */
PORTFOLIO.synthese = {
  pdf: "",                 // ex. "assets/docs/tableau-synthese-E5.pdf"
  session: "2027"
};
