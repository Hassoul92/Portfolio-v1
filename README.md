# Portfolio — Yassine Belakoul (BTS SIO SISR, session 2027)

Portfolio scolaire présenté aux épreuves du BTS SIO (option SISR) : parcours, stages, réalisations, compétences, veille technologique (Anthropic et Claude), tableau de synthèse E5 et contact.

Le site est **statique** (HTML5, CSS3 et JavaScript « vanilla ») : il n'a ni framework ni étape de build et fonctionne tel quel sur GitHub Pages.

## Arborescence

```
index.html              → structure de la page (sections et navigation)
css/style.css           → styles et variables des thèmes sombre et clair
js/main.js              → affichage et interactions (thème, filtres, modale, terminal…)
js/data/                → LES CONTENUS, modifiables sans toucher au code
  profil.js             → identité, liens, CV, PDF du tableau E5
  parcours.js           → formations et autres expériences
  stages.js             → stages
  realisations.js       → fiches de réalisations (TP, projets)
  competences.js        → compétences et niveaux
  veille.js             → veille : méthode, frise, fiches, relevés, sources
assets/img/             → favicon et photo
assets/docs/            → CV et documents PDF
```

## Modifier le contenu

1. Ouvrir le fichier voulu dans `js/data/`.
2. Modifier le texte **entre guillemets** (sans supprimer les virgules ni les accolades).
3. Un champ laissé vide (`""` ou `[]`) s'affiche **[À COMPLÉTER]** sur le site : on n'invente jamais une information.
4. Ajouter un PDF : le copier dans `assets/docs/`, puis indiquer son chemin, par exemple `doc: "assets/docs/tp-vlan.pdf"`.

## Tester en local

Ouvrir `index.html` dans un navigateur, ou lancer un petit serveur :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Mettre en ligne sur GitHub Pages

1. Créer un dépôt sur GitHub. S'il s'appelle `pseudo.github.io`, l'adresse sera `https://pseudo.github.io/`. Sinon, elle sera `https://pseudo.github.io/nom-du-depot/`.
2. Envoyer les fichiers :
   ```bash
   git init
   git add .
   git commit -m "Première version du portfolio"
   git branch -M main
   git remote add origin https://github.com/PSEUDO/NOM-DU-DEPOT.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Build and deployment → Source : Deploy from a branch**, puis choisir la branche `main` et le dossier `/ (root)`, et cliquer sur **Save**.
4. Attendre une à deux minutes, puis ouvrir l'adresse affichée.
5. Reporter cette adresse dans le champ « Adresse URL du portfolio » du tableau de synthèse E5.

## Avant de rendre le portfolio : à vérifier

- [ ] Plus aucun « [À COMPLÉTER] » sur le site.
- [ ] Liens GitHub et LinkedIn renseignés dans `profil.js`.
- [ ] CV publié **sans numéro de téléphone** et sans la ligne « recherche de stage ».
- [ ] Chaque réalisation a sa documentation PDF et `aConfirmer: false`.
- [ ] Niveaux de compétences validés.
- [ ] PDF officiel du tableau de synthèse E5 ajouté.
- [ ] Veille : nouveaux relevés ajoutés régulièrement (avec leur vraie date de collecte) et conclusion personnelle rédigée.
- [ ] Liens de la bibliographie testés.

## Accessibilité

- Lien d'évitement, navigation au clavier, focus visible.
- Contrastes conformes au niveau WCAG AA dans les deux thèmes.
- Animations désactivées si le système demande des animations réduites (`prefers-reduced-motion`).
- Sans JavaScript, l'identité, le CV et l'e-mail restent accessibles.
