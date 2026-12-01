# La tectonique des plaques : activités, corrections et quiz (3e, chapitre 2)

Site statique, sans dépendance ni connexion externe : il fonctionne tel quel sur GitHub Pages.

## Mise en ligne

Adresse du site, une fois GitHub Pages activé : **https://rroffi.github.io/3ech2-activites/** (c’est elle qu’il faut mettre dans le QR-code).

1. *Settings > General*, tout en bas (*Danger Zone*) : *Change visibility*, puis *Make public*.
2. *Settings > Pages* : *Source* = *Deploy from a branch*, branche `main`, dossier `/ (root)`, puis *Save*.
3. Après une ou deux minutes, le site est en ligne.

Le fichier `.nojekyll` indique à GitHub de servir les fichiers tels quels.

## Ce qu’il y a dedans

| Dossier | Contenu |
|---|---|
| `docs/` | Les PDF à télécharger : activités, fiches bilan, corrections, feuilles de modélisation, feuille de route |
| `pages/` | Une image par page de PDF, pour lire les fiches directement sur le site |
| `img/` | Les schémas utilisés dans les quiz |
| `js/data.js` | **Tout le contenu modifiable** : titres, résumés, questions des quiz, tips |

## Modifier le contenu

- **Une question de quiz ou un tip** : ouvre `js/data.js` (directement sur GitHub, avec le crayon). Dans un QCM, la **première** proposition est la bonne ; l’ordre est mélangé à l’affichage. Dans une question à écrire (`mot`), mets les réponses acceptées sans te soucier des accents ni des articles ; une petite faute d’orthographe est tolérée.
- **Lien vers le site d’entraînement** : renseigne `SITE_ENTRAINEMENT` en haut de `js/data.js` ; une tuile apparaît alors sur l’accueil.
- **Remplacer un PDF** (par exemple ta version avec les photos et les QR-codes collés) : remplace le fichier dans `docs/` en gardant le même nom. Les images de `pages/` servent à la lecture en ligne : remplace-les aussi (une image par page, environ 1 160 pixels de large, même nom, format WebP, JPG ou PNG en changeant l’extension dans `js/app.js`), ou envoie-moi le nouveau PDF et je les régénère.

## Les quiz

- **Entraînement** : sans chrono, une explication après chaque question.
- **Défi** : 20 secondes par question (30 s pour écrire un mot), 3 vies, bonus de temps et de série.
- 10 questions tirées au hasard par activité, 15 pour le grand quiz. Le meilleur score est gardé dans le navigateur de l’élève (rien n’est envoyé sur internet).
- Raccourcis clavier : A à D (ou 1 à 4) pour répondre, V ou F pour vrai/faux.

Polices Archivo et Lexend : licence SIL Open Font License (fichiers dans `fonts/`).
