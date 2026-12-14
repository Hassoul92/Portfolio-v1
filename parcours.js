/* =====================================================================
   DONNÉES : PARCOURS (frise du plus récent au plus ancien)
   Source : CV de Yassine Belakoul.
   ===================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

PORTFOLIO.parcours = {
  formations: [
    {
      periode: "2025 – 2027",
      diplome: "BTS Services Informatiques aux Organisations — option SISR",
      etablissement: "Lycée Charles de Foucauld, Paris",
      detail: "2e année, session d'examen 2027."
    },
    {
      periode: "2021 – 2024",
      diplome: "Baccalauréat professionnel Systèmes Numériques — option ARED",
      etablissement: "Lycée polyvalent Isaac Newton",
      detail: "Obtenu avec la mention Très bien."
    }
  ],

  // Emplois sans lien direct avec l'informatique : on met en avant les savoir-être.
  autresExperiences: [
    {
      structure: "Fnac",
      poste: "Employé polyvalent",
      duree: "4 semaines",
      description: "Conseil des clients sur les produits informatiques, électroniques et électroménagers selon leurs besoins.",
      savoirEtre: ["Relation client", "Vulgarisation technique"]
    },
    {
      structure: "Grand Rex",
      poste: "Employé polyvalent",
      duree: "5 semaines",
      description: "Caisse, accueil des spectateurs et gestion des files d'attente aux heures d'affluence.",
      savoirEtre: ["Rigueur", "Gestion du stress"]
    },
    {
      structure: "Centre Yannick Noah (association)",
      poste: "Bénévole — aide aux devoirs",
      duree: "2 mois",
      description: "Accompagnement scolaire de jeunes et animation de séances en petits groupes.",
      savoirEtre: ["Pédagogie", "Encadrement"]
    }
  ]
};
