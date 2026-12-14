/* =====================================================================
   DONNÉES : RÉALISATIONS (TP, projets, PPE, stages)
   ---------------------------------------------------------------------
   Une fiche = un objet { ... }. Champs :
   - categories : une ou plusieurs parmi
       "Réseau", "Système", "Sécurité", "Virtualisation", "Web"
   - aConfirmer : true → badge « brouillon » visible. Passe à false
     quand la fiche est complète et validée.
   - Tout champ vide ("" ou []) s'affiche « [À COMPLÉTER] ».
   RÈGLE : ne rien écrire qui n'a pas réellement été fait.
   ===================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

PORTFOLIO.realisations = [
  {
    id: "proxmox-r630",
    titre: "Serveur de virtualisation Proxmox sur Dell PowerEdge R630",
    categories: ["Virtualisation", "Système"],
    cadre: "Projet de classe — BTS SIO",
    periode: "",
    aConfirmer: true,
    resume: "Mise en place de Proxmox VE sur un serveur physique Dell PowerEdge R630, puis Debian, accès SSH et Apache/OpenSSL.",
    contexte: "",     // qui, où, pourquoi : à compléter
    besoin: "",
    role: "",         // TON rôle précis dans le groupe : à compléter
    objectifs: [],
    environnement: ["Serveur Dell PowerEdge R630", "Proxmox VE", "Debian", "SSH", "Apache", "OpenSSL"],
    etapes: [],
    difficultes: [],
    resultats: [],
    competences: [],
    doc: ""           // ex. "assets/docs/proxmox-r630.pdf"
  },
  {
    id: "transport-maritime",
    titre: "Projet de groupe : plateforme de transport maritime de conteneurs",
    categories: ["Réseau"],   // à confirmer selon le contenu de la matrice des flux
    cadre: "Projet de groupe — 2e année",
    periode: "",
    aConfirmer: true,
    resume: "Société fictive de mise en relation pour le transport maritime de conteneurs. Ma partie : la matrice des flux.",
    contexte: "",
    besoin: "",
    role: "Réalisation de la matrice des flux.",
    objectifs: [],
    environnement: [],
    etapes: [],
    difficultes: [],
    resultats: [],
    competences: [],
    doc: ""
  },
  {
    id: "tp-vlan-dhcp",
    titre: "TP réseau : VLAN et DHCP sous Packet Tracer",
    categories: ["Réseau"],
    cadre: "TP — BTS SIO",
    periode: "",
    aConfirmer: true,
    resume: "Segmentation d'un réseau local en VLAN et distribution automatique des adresses IP avec DHCP.",
    contexte: "",
    besoin: "",
    role: "",
    objectifs: [],
    environnement: ["Cisco Packet Tracer"],
    etapes: [],
    difficultes: [],
    resultats: [],
    competences: [],
    doc: ""
  }

  /* Modèle à copier pour ajouter une réalisation (CTF, Windows Server…) :
  ,{
    id: "identifiant-unique",
    titre: "",
    categories: ["Sécurité"],
    cadre: "",
    periode: "",
    aConfirmer: true,
    resume: "",
    contexte: "", besoin: "", role: "",
    objectifs: [], environnement: [], etapes: [],
    difficultes: [], resultats: [], competences: [],
    doc: ""
  }
  */
];
