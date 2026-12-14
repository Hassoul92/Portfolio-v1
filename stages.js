/* =====================================================================
   DONNÉES : STAGES
   Laisser "" ou [] pour ce qui n'est pas encore connu
   → le site affiche « [À COMPLÉTER] ».
   Les compétences BTS sont celles du bloc 1 du référentiel :
   À FAIRE VALIDER par ton professeur.
   ===================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

PORTFOLIO.stages = [
  {
    entreprise: "Saint-Gobain",
    poste: "Stagiaire SIRH",
    annee: "",          // ex. "Stage de 1re année de BTS" → à confirmer
    periode: "",        // ex. "mai – juin 2026" → dates exactes à compléter
    duree: "5 semaines",
    missions: [
      "Administration du SIRH : création, modification et désactivation des comptes utilisateurs et des habilitations.",
      "Contrôle et mise à jour des données des collaborateurs dans le respect de la confidentialité et du RGPD.",
      "Support utilisateurs : traitement des demandes et des incidents remontés par les équipes RH, diagnostic et résolution.",
      "Accompagnement des utilisateurs sur l'outil et rédaction de procédures."
    ],
    technologies: [],   // nom du SIRH, outil de ticketing, Active Directory… → à compléter
    competences: [
      "Gestion des identités et des accès (habilitations)",
      "Répondre aux incidents et aux demandes d'assistance et d'évolution",
      "Mettre à disposition des utilisateurs un service informatique",
      "Rédaction de documentation et de procédures",
      "Protection des données personnelles (RGPD)"
    ],
    doc: ""             // ex. "assets/docs/rapport-stage-saint-gobain.pdf"
  },
  {
    entreprise: "",     // entreprise du stage de 2e année → à compléter
    poste: "",
    annee: "Stage de 2e année de BTS",
    periode: "4 janvier – 5 février 2027",
    duree: "5 semaines",
    missions: [],
    technologies: [],
    competences: [],
    doc: ""
  }
];
