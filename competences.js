/* =====================================================================
   DONNÉES : COMPÉTENCES
   Niveaux possibles : "Notions", "Pratique", "Maîtrise".
   Pas de pourcentages. Niveaux PROPOSÉS d'après le CV : à valider.
   ===================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

PORTFOLIO.competences = {
  domaines: [
    {
      nom: "Réseau",
      items: [
        { nom: "TCP/IP", niveau: "Pratique" },
        { nom: "Adressage IP", niveau: "Pratique" },
        { nom: "DHCP", niveau: "Pratique" },
        { nom: "VLAN", niveau: "Pratique" },
        { nom: "DNS", niveau: "Notions" },
        { nom: "HTTP / HTTPS", niveau: "Notions" }
      ]
    },
    {
      nom: "Systèmes Windows / Linux",
      items: [
        { nom: "Linux : commandes de base, navigation", niveau: "Pratique" },
        { nom: "SSH", niveau: "Pratique" },
        { nom: "CMD", niveau: "Pratique" },
        { nom: "PowerShell", niveau: "Notions" }
      ]
    },
    {
      nom: "Virtualisation",
      items: [
        { nom: "Proxmox VE", niveau: "Pratique" },
        { nom: "VMware", niveau: "Notions" }
      ]
    },
    {
      nom: "Cybersécurité",
      items: [
        { nom: "Gestion des habilitations et des accès", niveau: "Pratique" },
        { nom: "Protection des données (RGPD)", niveau: "Notions" }
        // À compléter : durcissement, pare-feu, CTF… seulement si réellement pratiqué
      ]
    },
    {
      nom: "Programmation",
      items: [
        { nom: "HTML / CSS", niveau: "Pratique" },
        { nom: "Python", niveau: "Notions" },
        { nom: "PHP", niveau: "Notions" }
      ]
    },
    {
      nom: "Outils",
      items: [
        { nom: "Cisco Packet Tracer", niveau: "Pratique" },
        { nom: "Microsoft Office", niveau: "Pratique" }
      ]
    }
  ],

  langues: [
    { nom: "Français", niveau: "Langue maternelle" },
    { nom: "Anglais", niveau: "Intermédiaire (B1)" }
  ],

  savoirEtre: [
    "Rigueur et sens de l'organisation",
    "Esprit d'analyse et résolution de problèmes",
    "Curiosité technique et veille",
    "Travail en équipe",
    "Gestion du stress et des priorités",
    "Pédagogie et communication"
  ]
};
