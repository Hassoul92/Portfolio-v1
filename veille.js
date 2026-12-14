/* =====================================================================
   DONNÉES : VEILLE TECHNOLOGIQUE — « Anthropic et Claude »
   ---------------------------------------------------------------------
   Règles :
   - chaque fait a une source datée (clé de l'objet SOURCES) ;
   - nature : "Fait" (vérifié), "Annonce" (déclaration d'intention de
     l'entreprise, pas encore réalisée) ou "Analyse" (avis personnel) ;
   - tout est reformulé, aucun copier-coller d'article.
   Pour ajouter un relevé : copier un objet dans « releves » avec la
   VRAIE date de collecte (ne jamais antidater).
   ===================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

/* ---------- Bibliographie : toutes les sources utilisées ---------- */
const SOURCES = {
  company:   { titre: "Company — présentation de l'entreprise", site: "anthropic.com", date: "consultée le 14/12/2026", url: "https://www.anthropic.com/company" },
  cai:       { titre: "Constitutional AI: Harmlessness from AI Feedback", site: "anthropic.com (recherche)", date: "15/12/2022", url: "https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback" },
  claude1:   { titre: "Introducing Claude", site: "anthropic.com (news)", date: "14/03/2023", url: "https://www.anthropic.com/news/introducing-claude" },
  rsp:       { titre: "Anthropic's Responsible Scaling Policy", site: "anthropic.com (news)", date: "19/09/2023", url: "https://www.anthropic.com/news/anthropics-responsible-scaling-policy" },
  ltbt:      { titre: "The Long-Term Benefit Trust", site: "anthropic.com (news)", date: "19/09/2023", url: "https://www.anthropic.com/news/the-long-term-benefit-trust" },
  amazon:    { titre: "Expanding access to safer AI with Amazon", site: "anthropic.com (news)", date: "25/09/2023", url: "https://www.anthropic.com/news/anthropic-amazon" },
  claude3:   { titre: "Introducing the next generation of Claude", site: "anthropic.com (news)", date: "04/03/2024", url: "https://www.anthropic.com/news/claude-3-family" },
  interp:    { titre: "Mapping the Mind of a Large Language Model", site: "anthropic.com (recherche)", date: "21/05/2024", url: "https://www.anthropic.com/research/mapping-mind-language-model" },
  mcp:       { titre: "Introducing the Model Context Protocol", site: "anthropic.com (news)", date: "25/11/2024", url: "https://www.anthropic.com/news/model-context-protocol" },
  claude4:   { titre: "Introducing Claude 4", site: "anthropic.com (news)", date: "22/05/2025", url: "https://www.anthropic.com/news/claude-4" },
  asl3:      { titre: "Activating AI Safety Level 3 Protections", site: "anthropic.com (news)", date: "22/05/2025", url: "https://www.anthropic.com/news/activating-asl3-protections" },
  euCode:    { titre: "Anthropic to sign the EU Code of Practice", site: "anthropic.com (news)", date: "juillet 2025", url: "https://www.anthropic.com/news/eu-code-practice" },
  aiAct:     { titre: "AI Act — cadre réglementaire européen sur l'IA", site: "Commission européenne", date: "consultée le 14/12/2026", url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" },
  opus45:    { titre: "Introducing Claude Opus 4.5", site: "anthropic.com (news)", date: "24/11/2025", url: "https://www.anthropic.com/news/claude-opus-4-5" },
  opus46:    { titre: "Claude Opus 4.6", site: "anthropic.com (news)", date: "05/02/2026", url: "https://www.anthropic.com/news/claude-opus-4-6" },
  seriesG:   { titre: "Anthropic raises $30 billion in Series G funding at $380 billion post-money valuation", site: "anthropic.com (news)", date: "12/02/2026", url: "https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation" },
  glasswing: { titre: "Project Glasswing", site: "anthropic.com", date: "07/04/2026", url: "https://www.anthropic.com/glasswing" },
  seriesH:   { titre: "Anthropic vaults to a $965 billion valuation with new funding as Claude demand surges", site: "Associated Press (via ClickOnDetroit)", date: "28/05/2026", url: "https://www.clickondetroit.com/business/2026/05/28/anthropic-vaults-to-a-965-billion-valuation-with-new-funding-as-claude-demand-surges/" },
  s1conf:    { titre: "AI giant Anthropic prepares to sell stock to the public, files preliminary IPO paperwork", site: "NPR", date: "01/06/2026", url: "https://www.npr.org/2026/06/01/nx-s1-5843199/anthropic-ipo-filing-ai-large" },
  fableAcc:  { titre: "Communiqué sur l'accès à Claude Fable 5 et Mythos 5", site: "anthropic.com (news)", date: "30/06/2026", url: "https://www.anthropic.com/news/fable-mythos-access" },
  cio:       { titre: "US reverses export restrictions on Anthropic's Fable 5, Mythos 5 AI models", site: "CIO", date: "juillet 2026", url: "https://www.cio.com/article/4191550/us-reverses-export-restrictions-on-anthropics-fable-5-mythos-5-ai-models.html" },
  pentagon:  { titre: "Judge says Pentagon's measures against Anthropic were 'illegal and baseless'", site: "PBS NewsHour / Associated Press", date: "28/08/2026", url: "https://www.pbs.org/newshour/politics/judge-says-pentagons-measures-against-anthropic-were-illegal-and-baseless" },
  pace:      { titre: "We Must Pace the Frontier", site: "darioamodei.com (blog du PDG)", date: "12/09/2026", url: "https://darioamodei.com/post/we-must-pace-the-frontier" },
  opus55:    { titre: "Introducing Claude Opus 5.5", site: "anthropic.com (news)", date: "22/09/2026", url: "https://www.anthropic.com/news/claude-opus-5-5" },
  tcOpus55:  { titre: "Anthropic releases Opus 5.5 with lower prices and Fable-level performance", site: "TechCrunch", date: "22/09/2026", url: "https://techcrunch.com/2026/09/22/anthropic-releases-opus-5-5-with-lower-prices-and-fable-level-performance/" },
  sonnet55:  { titre: "Claude Sonnet 5.5", site: "anthropic.com", date: "28/09/2026", url: "https://www.anthropic.com/claude-sonnet-5-5" },
  haiku55:   { titre: "Anthropic upgrades Claude with new Haiku 5.5 model", site: "9to5Mac", date: "07/10/2026", url: "https://9to5mac.com/2026/10/07/anthropic-upgrades-claude-with-new-haiku-5-5-model-details-here/" },
  s1public:  { titre: "Anthropic files for IPO: what the S-1 reveals", site: "Citywire", date: "octobre 2026", url: "https://citywire.com/americas/news/anthropic-files-for-ipo-what-the-s-1-reveals/a2502239" },
  fable52:   { titre: "Anthropic releases Mythos 5.2, Fable 5.2", site: "Constellation Research", date: "09/11/2026", url: "https://www.constellationr.com/insights/news/anthropic-releases-mythos-52-fable-52" },
  ipo:       { titre: "Anthropic IPO: Claude Maker Opens at $111.50 in Record Nasdaq Debut", site: "TechRepublic", date: "19/11/2026", url: "https://www.techrepublic.com/article/news-anthropic-ipo-nasdaq-trading-debut/" },
  delay:     { titre: "Anthropic delays next frontier Claude model pretraining to January", site: "GCN", date: "03/12/2026", url: "https://gcn.com/anthropic-delays-next-claude-model/23710/" },
  aup:       { titre: "Usage Policy (section sur les attaques cryptographiques)", site: "anthropic.com (legal)", date: "08/12/2026", url: "https://www.anthropic.com/legal/aup" },
  crypto:    { titre: "Anthropic bans using Claude to develop new ways to break widely used encryption", site: "StockAnalysis (revue de presse)", date: "08/12/2026", url: "https://stockanalysis.com/news/anthropic-bans-claude-encryption-attacks/" }
};

PORTFOLIO.veille = {
  sources: SOURCES,

  question: "Comment évoluent l'entreprise Anthropic et ses modèles d'IA Claude, et qu'est-ce que cela change pour un technicien systèmes, réseaux et cybersécurité ?",
  dateVeille: "décembre 2026",

  /* ---------- C. Méthodologie (dispositif de veille) ----------
     PROPOSITION à adapter : ne garde que les outils que tu utilises VRAIMENT. */
  methodologie: {
    motsCles: ["Anthropic", "Claude", "Claude Code", "Opus", "Mythos", "Responsible Scaling Policy", "IA cybersécurité", "AI Act"],
    outils: [
      { nom: "Agrégateur RSS (Inoreader ou Feedly)", usage: "Suivre les sites d'actualité tech et, quand un flux existe, les pages officielles." },
      { nom: "Google Alertes", usage: "Alertes sur « Anthropic » et « Claude AI », reçues une fois par jour." },
      { nom: "Pages officielles", usage: "anthropic.com/news, anthropic.com/research, docs.claude.com et les notes de version sur support.claude.com." },
      { nom: "Comptes officiels", usage: "Comptes d'Anthropic et de Claude sur les réseaux, pour être prévenu des annonces." }
    ],
    frequence: "Lecture rapide chaque semaine (30 min environ) et un relevé écrit toutes les deux semaines.",
    tri: [
      "Je classe chaque info dans une catégorie : Entreprise, Modèles, Produits, Sécurité/IA responsable, Partenariats/Financement, Réglementation.",
      "Je distingue un fait (déjà réalisé), une annonce (promesse de l'entreprise) et mon analyse.",
      "Je garde la date de l'article ET la date à laquelle je l'ai collecté."
    ],
    verification: [
      "Priorité à la source officielle (anthropic.com, docs, notes de version).",
      "Pour une info venant d'un média : je la croise avec au moins une deuxième source sérieuse.",
      "Une rumeur ou une « fuite » n'est pas retenue tant qu'elle n'est pas confirmée.",
      "Je vérifie que l'article est récent et que la date de l'événement correspond."
    ]
  },

  /* ---------- A. Frise chronologique ---------- */
  categories: ["Entreprise", "Modèles", "Produits", "Sécurité/IA responsable", "Partenariats/Financement", "Réglementation"],

  frise: [
    { date: "2021", titre: "Création d'Anthropic", categorie: "Entreprise", nature: "Fait",
      resume: "D'anciens chercheurs d'OpenAI, dont Dario et Daniela Amodei, fondent Anthropic à San Francisco. L'entreprise se présente comme un laboratoire de recherche et de sécurité de l'IA.",
      sources: ["company"] },
    { date: "2022-12-15", titre: "Publication de « Constitutional AI »", categorie: "Sécurité/IA responsable", nature: "Fait",
      resume: "Anthropic décrit une méthode pour entraîner un modèle à suivre une liste de principes écrits (une « constitution ») plutôt que de dépendre uniquement d'annotations humaines.",
      sources: ["cai"] },
    { date: "2023-03-14", titre: "Lancement du premier Claude", categorie: "Modèles", nature: "Fait",
      resume: "Première version publique de l'assistant Claude, proposée aux entreprises via une API.",
      sources: ["claude1"] },
    { date: "2023-09-19", titre: "Politique de mise à l'échelle responsable (RSP)", categorie: "Sécurité/IA responsable", nature: "Fait",
      resume: "Anthropic définit des niveaux de sécurité (ASL) : plus un modèle est capable, plus les protections exigées avant son déploiement sont strictes.",
      sources: ["rsp"] },
    { date: "2023-09-25", titre: "Partenariat avec Amazon", categorie: "Partenariats/Financement", nature: "Fait",
      resume: "Amazon devient un investisseur majeur et AWS un fournisseur cloud principal d'Anthropic.",
      sources: ["amazon"] },
    { date: "2024-03-04", titre: "Famille Claude 3 : Haiku, Sonnet, Opus", categorie: "Modèles", nature: "Fait",
      resume: "Apparition des trois gammes encore utilisées : Haiku (rapide et économique), Sonnet (intermédiaire) et Opus (le plus capable).",
      sources: ["claude3"] },
    { date: "2024-05-21", titre: "Avancée en interprétabilité", categorie: "Sécurité/IA responsable", nature: "Fait",
      resume: "Les chercheurs identifient des millions de « concepts » à l'intérieur d'un modèle Claude : une étape pour comprendre ce qui se passe dans la boîte noire.",
      sources: ["interp"] },
    { date: "2024-11-25", titre: "Model Context Protocol (MCP)", categorie: "Produits", nature: "Fait",
      resume: "Protocole ouvert qui permet de connecter un assistant IA à des outils et des sources de données (fichiers, bases, applications).",
      sources: ["mcp"] },
    { date: "2025-05-22", titre: "Claude 4 et Claude Code pour tous", categorie: "Modèles", nature: "Fait",
      resume: "Sortie des modèles Claude Opus 4 et Sonnet 4. Claude Code, l'outil de développement en ligne de commande, devient disponible pour tous.",
      sources: ["claude4"] },
    { date: "2025-05-22", titre: "Activation des protections ASL-3", categorie: "Sécurité/IA responsable", nature: "Fait",
      resume: "Pour la première fois, Anthropic applique le niveau de protection ASL-3 de sa RSP, par précaution, au lancement de Claude Opus 4.",
      sources: ["asl3"] },
    { date: "2025-07", titre: "Code de bonnes pratiques européen", categorie: "Réglementation", nature: "Fait",
      resume: "Anthropic annonce qu'il signe le code de bonnes pratiques de l'UE pour les modèles d'IA à usage général, lié à l'AI Act.",
      sources: ["euCode", "aiAct"] },
    { date: "2025-11-24", titre: "Claude Opus 4.5", categorie: "Modèles", nature: "Fait",
      resume: "Nouveau modèle phare, mis en avant pour le code, les agents et l'utilisation d'un ordinateur.",
      sources: ["opus45"] },
    { date: "2026-02-05", titre: "Claude Opus 4.6", categorie: "Modèles", nature: "Fait",
      resume: "Contexte d'un million de tokens (en bêta) et équipes d'agents dans Claude Code, sans hausse de prix.",
      sources: ["opus46"] },
    { date: "2026-02-12", titre: "Levée de 30 milliards de dollars (série G)", categorie: "Partenariats/Financement", nature: "Fait",
      resume: "Levée menée par GIC et Coatue, qui valorise l'entreprise à 380 milliards de dollars. Les fonds servent surtout à étendre l'infrastructure.",
      sources: ["seriesG"] },
    { date: "2026-02", titre: "Conflit avec le Pentagone", categorie: "Réglementation", nature: "Fait",
      resume: "Le département de la Défense classe Anthropic comme « risque pour la chaîne d'approvisionnement » après son refus d'un usage militaire sans restriction. L'entreprise porte plainte en mars.",
      sources: ["pentagon"] },
    { date: "2026-04-07", titre: "Project Glasswing et Claude Mythos Preview", categorie: "Sécurité/IA responsable", nature: "Fait",
      resume: "Un modèle très performant en recherche de vulnérabilités est réservé à des partenaires chargés de logiciels critiques, pour la cyberdéfense uniquement.",
      sources: ["glasswing"] },
    { date: "2026-05-28", titre: "Levée de 65 milliards de dollars (série H)", categorie: "Partenariats/Financement", nature: "Fait",
      resume: "Nouvelle levée qui porte la valorisation à 965 milliards de dollars.",
      sources: ["seriesH"] },
    { date: "2026-06-01", titre: "Dépôt confidentiel en vue d'une introduction en Bourse", categorie: "Entreprise", nature: "Fait",
      resume: "Anthropic soumet de façon confidentielle un projet de document S-1 au gendarme boursier américain (SEC).",
      sources: ["s1conf"] },
    { date: "2026-06-09", titre: "Claude Fable 5 et Mythos 5", categorie: "Modèles", nature: "Fait",
      resume: "Lancement de deux versions d'un même modèle : Fable pour le grand public, avec des garde-fous en biologie et en cybersécurité, et Mythos, réservé à des organisations vérifiées.",
      sources: ["cio"] },
    { date: "2026-06-12", titre: "Contrôles à l'exportation, puis levée", categorie: "Réglementation", nature: "Fait",
      resume: "Le département du Commerce américain impose des contrôles à l'exportation, ce qui pousse Anthropic à suspendre l'accès aux deux modèles. Les contrôles sont levés le 30 juin et l'accès revient le 1er juillet.",
      sources: ["fableAcc", "cio"] },
    { date: "2026-07-24", titre: "Claude Opus 5", categorie: "Modèles", nature: "Fait",
      resume: "Nouvelle génération du modèle Opus.",
      sources: ["tcOpus55"] },
    { date: "2026-08-27", titre: "Décision de justice contre le Pentagone", categorie: "Réglementation", nature: "Fait",
      resume: "Une juge fédérale estime que la désignation d'Anthropic comme risque était illégale (représailles contraires au 1er amendement). Le gouvernement devrait faire appel.",
      sources: ["pentagon"] },
    { date: "2026-09-12", titre: "« We Must Pace the Frontier »", categorie: "Sécurité/IA responsable", nature: "Annonce",
      resume: "Dario Amodei propose de ralentir volontairement la progression des capacités pour laisser la sécurité rattraper son retard. Première étape : des évaluateurs indépendants intégrés en permanence dans l'entreprise.",
      sources: ["pace"] },
    { date: "2026-09-22", titre: "Claude Opus 5.5", categorie: "Modèles", nature: "Fait",
      resume: "Premier modèle de la famille 5.5, présenté comme environ 40 % moins cher à faire tourner qu'Opus 5. Il a été testé avant sa sortie par des évaluateurs externes.",
      sources: ["opus55", "tcOpus55"] },
    { date: "2026-09-28", titre: "Claude Sonnet 5.5", categorie: "Modèles", nature: "Fait",
      resume: "Modèle intermédiaire plus rapide. C'est le premier Sonnet lancé avec des garde-fous en cybersécurité.",
      sources: ["sonnet55"] },
    { date: "2026-10-07", titre: "Claude Haiku 5.5", categorie: "Modèles", nature: "Fait",
      resume: "Petit modèle pour les tâches répétitives en grand volume, annoncé comme environ 75 % moins cher que Haiku 4.5.",
      sources: ["haiku55"] },
    { date: "2026-10-26", titre: "Document S-1 rendu public", categorie: "Entreprise", nature: "Fait",
      resume: "Le prospectus d'introduction en Bourse est publié, avec une cotation prévue au Nasdaq sous le symbole ANT.",
      sources: ["s1public"] },
    { date: "2026-11-09", titre: "Claude Fable 5.2 et Mythos 5.2", categorie: "Modèles", nature: "Fait",
      resume: "Mise à jour des modèles les plus puissants, avec des réponses plus rapides et une baisse du prix de l'API. Mythos reste réservé aux programmes de vérification.",
      sources: ["fable52"] },
    { date: "2026-11-19", titre: "Entrée en Bourse au Nasdaq", categorie: "Entreprise", nature: "Fait",
      resume: "Les actions sont introduites à 83 dollars et ouvrent à 111,50 dollars. L'opération est présentée comme la plus grande introduction en Bourse jamais réalisée.",
      sources: ["ipo"] },
    { date: "2026-11-30", titre: "Report de l'entraînement du prochain modèle", categorie: "Sécurité/IA responsable", nature: "Annonce",
      resume: "Dario Amodei annonce que le pré-entraînement du prochain modèle est repoussé d'au moins six semaines, à janvier, pour renforcer la sécurité et l'alignement.",
      sources: ["delay"] },
    { date: "2026-12-08", titre: "Interdiction des attaques cryptographiques", categorie: "Sécurité/IA responsable", nature: "Fait",
      resume: "La politique d'utilisation interdit désormais d'utiliser Claude pour mettre au point de nouvelles façons de casser le chiffrement couramment utilisé.",
      sources: ["aup", "crypto"] }
  ],

  /* ---------- B. Fiches thématiques ---------- */
  fiches: [
    {
      titre: "1. Histoire de l'entreprise",
      blocs: [
        { nature: "Fait", texte: "Anthropic a été fondée en 2021 par d'anciens chercheurs d'OpenAI, dont Dario Amodei (PDG) et Daniela Amodei (présidente). Sa mission affichée : faire en sorte que le passage à une IA puissante se passe bien pour l'humanité.", sources: ["company"] },
        { nature: "Fait", texte: "Anthropic est une « Public Benefit Corporation » (société à mission). En 2023, elle crée le Long-Term Benefit Trust, un comité indépendant qui désigne une partie du conseil d'administration.", sources: ["ltbt"] },
        { nature: "Fait", texte: "Principaux partenaires et financements : Amazon (AWS) depuis 2023, puis de très grosses levées en 2026 (30 milliards de dollars en février, 65 milliards en mai). Le 19 novembre 2026, l'entreprise entre en Bourse au Nasdaq.", sources: ["amazon", "seriesG", "seriesH", "ipo"] },
        { nature: "Fait", texte: "En 2026, Anthropic s'oppose au Pentagone, qui voulait un usage militaire sans restriction de ses modèles. Une juge fédérale lui donne raison en août.", sources: ["pentagon"] }
      ]
    },
    {
      titre: "2. Claude et claude.ai",
      blocs: [
        { nature: "Fait", texte: "Depuis Claude 3 (2024), les modèles se déclinent en trois gammes : Haiku (rapide, peu cher), Sonnet (polyvalent) et Opus (le plus capable). En 2026 s'ajoute un niveau supérieur, Mythos, avec sa version grand public Fable.", sources: ["claude3", "cio"] },
        { nature: "Fait", texte: "Les générations s'enchaînent vite : Claude 4 (mai 2025), Opus 4.5 (novembre 2025), Opus 4.6 (février 2026), Opus 5 (juillet 2026), puis la famille 5.5 (septembre-octobre 2026) et Fable / Mythos 5.2 (novembre 2026).", sources: ["claude4", "opus45", "opus46", "tcOpus55", "opus55", "fable52"] },
        { nature: "Fait", texte: "Les produits : l'application Claude (web, ordinateur, mobile), l'API pour les développeurs, Claude Code pour programmer depuis le terminal, et le protocole MCP pour connecter Claude à d'autres outils. Les modèles sont aussi proposés sur AWS, Google Cloud et Microsoft Azure.", sources: ["claude4", "mcp", "opus55"] },
        { nature: "Analyse", texte: "Ce qui distingue Anthropic : la sécurité est mise au centre de la communication (RSP, garde-fous, évaluations externes) et l'entreprise vise surtout les entreprises et les développeurs plutôt que le grand public." }
      ]
    },
    {
      titre: "3. Mises à jour récentes (12 derniers mois)",
      blocs: [
        { nature: "Fait", texte: "Septembre-octobre 2026 : la famille Claude 5.5 sort. Opus 5.5 coûte environ 40 % moins cher à faire tourner qu'Opus 5, Sonnet 5.5 est plus rapide et Haiku 5.5 bien moins cher.", sources: ["opus55", "sonnet55", "haiku55"] },
        { nature: "Fait", texte: "Novembre 2026 : Fable 5.2 et Mythos 5.2 sortent, avec une baisse du prix de l'API.", sources: ["fable52"] },
        { nature: "Fait", texte: "8 décembre 2026 : la politique d'utilisation interdit de se servir de Claude pour inventer de nouvelles attaques contre le chiffrement couramment utilisé.", sources: ["aup", "crypto"] }
      ]
    },
    {
      titre: "4. Sécurité et IA responsable",
      blocs: [
        { nature: "Fait", texte: "La politique de mise à l'échelle responsable (RSP, 2023) fixe des niveaux de protection (ASL) qui augmentent avec les capacités des modèles. Le niveau ASL-3 a été activé pour la première fois en mai 2025.", sources: ["rsp", "asl3"] },
        { nature: "Fait", texte: "Constitutional AI : le modèle apprend à respecter une liste de principes écrits, ce qui rend ses règles de comportement plus transparentes.", sources: ["cai"] },
        { nature: "Fait", texte: "Interprétabilité : la recherche tente de « lire » les concepts représentés à l'intérieur du réseau de neurones pour mieux contrôler le modèle.", sources: ["interp"] },
        { nature: "Fait", texte: "Régulation : en Europe, l'AI Act impose des obligations aux fournisseurs de modèles à usage général, et Anthropic a signé le code de bonnes pratiques associé. Aux États-Unis, l'année 2026 a été marquée par les contrôles à l'exportation sur Fable et Mythos, puis par leur levée.", sources: ["aiAct", "euCode", "fableAcc"] },
        { nature: "Annonce", texte: "Septembre-novembre 2026 : le PDG défend un « rythme » plus lent de progression des capacités, avec des évaluateurs externes intégrés en permanence, et repousse l'entraînement du prochain modèle à janvier 2027.", sources: ["pace", "delay"] }
      ]
    },
    {
      titre: "5. Projets futurs et perspectives",
      blocs: [
        { nature: "Annonce", texte: "Le pré-entraînement du prochain modèle doit reprendre en janvier 2027. L'entreprise annonce qu'elle repoussera encore si les progrès en sécurité ne la satisfont pas.", sources: ["delay"] },
        { nature: "Annonce", texte: "Anthropic s'engage à donner à des évaluateurs indépendants un accès permanent à ses modèles et à ses équipes, et appelle les autres laboratoires et les gouvernements à faire de même.", sources: ["pace"] },
        { nature: "Analyse", texte: "Tendances probables, à surveiller avec prudence : des modèles de plus en plus autonomes (agents), un accès réservé pour les capacités sensibles (cybersécurité, biologie) et un rôle grandissant des États dans le calendrier des sorties. Depuis l'entrée en Bourse, la pression commerciale est aussi plus forte." }
      ]
    },
    {
      titre: "6. Impact pour un technicien SISR",
      blocs: [
        { nature: "Analyse", texte: "Automatisation : l'IA aide à écrire et à expliquer des scripts (Bash, PowerShell, Python) pour les tâches répétitives : création de comptes, sauvegardes, inventaire." },
        { nature: "Analyse", texte: "Aide au diagnostic : on peut lui faire analyser des journaux ou des messages d'erreur et lui demander des pistes de résolution. Les commandes proposées se vérifient toujours avant d'être exécutées, de préférence d'abord dans un lab." },
        { nature: "Fait", texte: "Cybersécurité : des modèles comme Mythos trouvent des vulnérabilités à grande échelle. Anthropic en réserve donc l'accès aux défenseurs (Project Glasswing) et encadre les usages risqués, par exemple la cryptanalyse.", sources: ["glasswing", "aup"] },
        { nature: "Analyse", texte: "Risques : fuite de données si l'on colle des mots de passe, des configurations ou des données personnelles (attention au RGPD), réponses fausses présentées avec assurance, et injection de consignes (« prompt injection ») quand un agent a accès au système." },
        { nature: "Analyse", texte: "Bonnes pratiques : ne jamais partager de secrets, respecter la charte informatique de l'entreprise, donner aux agents le moins de droits possible, relire et tester chaque script, garder une trace de ce qui a été généré." }
      ]
    }
  ],

  /* ---------- Relevés datés (le premier est fait le jour de la mise en place) ---------- */
  releves: [
    {
      numero: 1,
      dateCollecte: "14/12/2026",
      entrees: [
        { source: "opus55", fiabilite: "Élevée : source officielle (mais l'entreprise parle de son propre produit, donc à croiser).",
          resume: "Opus 5.5 est le premier modèle de la famille 5.5. Il est annoncé comme moins cher à utiliser et a été testé par des évaluateurs externes avant sa sortie." },
        { source: "tcOpus55", fiabilite: "Bonne : grand média tech, qui confirme la source officielle.",
          resume: "L'article situe Opus 5.5 dans la gamme (Haiku, Sonnet, Opus) et rappelle qu'Opus 5 était sorti deux mois plus tôt." },
        { source: "delay", fiabilite: "Moyenne à bonne : média spécialisé. L'essai original du PDG est à lire pour confirmer.",
          resume: "L'entraînement du prochain grand modèle est décalé d'au moins six semaines, à janvier, pour renforcer la protection des poids du modèle et l'alignement." },
        { source: "aup", fiabilite: "Élevée : texte officiel de la politique d'utilisation.",
          resume: "Depuis le 8 décembre 2026, il est interdit d'utiliser Claude pour mettre au point de nouvelles attaques contre le chiffrement couramment utilisé." }
      ],
      synthese: {
        appris: "Anthropic sort beaucoup de modèles mais met désormais en avant la sécurité et un rythme plus lent. Certaines capacités, comme la cybersécurité offensive ou la cryptanalyse, sont réservées ou interdites.",
        reflexion: "[À COMPLÉTER : ton avis personnel, avec tes mots]",
        surveiller: ["Reprise (ou non) de l'entraînement du prochain modèle en janvier 2027", "Application de l'AI Act européen aux modèles comme Claude", "Évolution des garde-fous en cybersécurité"]
      }
    }
  ],

  /* ---------- D. Synthèse personnelle et conclusion ----------
     À écrire TOI-MÊME : le jury te questionnera dessus. */
  conclusion: ""
};
