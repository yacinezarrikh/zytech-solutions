# ZY Tech Solutions — site vitrine

Site statique, deux langues (français / arabe RTL), sans framework, sans CDN, sans serveur.
Thème clair par défaut ; un bouton dans l'en-tête bascule en sombre (choix gardé dans le navigateur).
Il s'ouvre en double-cliquant sur `index.html`.

## Structure

```
index.html                     accueil
services.html                  les 8 domaines
realisations.html              fiches chantier (modèles à remplacer)
contact.html                   formulaire + coordonnées
services/*.html                8 pages, une par domaine
assets/css/style.css           feuille unique
assets/js/app.js               rendu des pages
assets/js/content.js           contenu embarqué (GÉNÉRÉ depuis content.json)
assets/img/favicon.svg
content.json                   LA source de tout le texte
gen.mjs                        régénère les coquilles HTML (node gen.mjs)
sync-content.mjs               recopie content.json dans content.js (node sync-content.mjs)
check.mjs / shot.mjs           outils de contrôle et de capture (Chrome requis)
shots/                         captures desktop et mobile, FR et AR
```

## Modifier le contenu

Tout le texte, toutes les listes et tous les liens vivent dans `content.json`.
Un seul fichier, deux langues (`fr` / `ar`), aucune chaîne codée en dur dans les pages.

1. Modifier `content.json`.
2. Lancer `node sync-content.mjs` (copie le JSON dans `assets/js/content.js`).
3. Recharger le navigateur.

Pourquoi le doublon : une page ouverte en local (`file://`) n'a pas le droit de lire un
`.json` par `fetch`. `content.js` embarque les mêmes données sous forme de script.
C'est le seul rôle de ce fichier — ne pas l'éditer à la main.

Ajouter une page de service : ajouter l'entrée dans `services` (content.json), ajouter la
page dans `pages` (fr et ar), puis `node gen.mjs && node sync-content.mjs`.

## Ce qui reste à remplacer

- **Fiches chantier** (`cases` dans `content.json`) : quatre modèles. Le secteur et la
  trame sont écrits ; les noms de clients, les quantités et les résultats sont entre
  `[[crochets]]` et s'affichent en jaune. Aucune fiche n'est présentée comme un chantier livré.
  Il en faut trois à cinq avec ses vrais projets.
- **Coordonnées** : téléphone, e-mail et adresse sont les siens et déjà en place.
  Adresse sur la page contact uniquement, pas dans le pied de page, pas de carte.
- **Horaires** : « Sur rendez-vous ». À préciser s'il veut autre chose.

Aucune promesse non vérifiable n'est écrite : pas de 24/7, pas de couverture nationale,
pas de certification, pas d'avis client, pas d'années d'expérience.

## Le formulaire

La demande ne part pas automatiquement. Le formulaire prépare un e-mail prérempli vers `yacinezarrikh193@gmail.com`; le visiteur doit vérifier le brouillon puis appuyer sur Envoyer. Si aucune messagerie ne s’ouvre, le texte peut être copié et envoyé manuellement.

Le mode FormSubmit reste disponible dans `assets/js/app.js` mais est désactivé par défaut. Ne mettre `FORM_SUBMIT_ACTIVE` à `true` qu’après confirmation de l’activation par le propriétaire. Une fois activé et utilisé, FormSubmit peut envoyer les demandes sans dépendre du logiciel de messagerie du visiteur.

## Admin

Rien de factice n'a été ajouté. `content.json` est déjà la forme qu'un panneau
d'administration lirait et écrirait : une interface d'édition pourra être ajoutée plus tard
sans toucher aux pages. Un faux panneau qui n'éditerait que le navigateur du visiteur
n'aurait servi à rien.

## Mise en ligne

N'importe quel hébergement statique : on téléverse le dossier tel quel (OVH, Hostinger,
Netlify, Vercel, GitHub Pages). Aucune compilation, aucune base de données.
Le formulaire et les pages fonctionnent sans configuration.

## Vérifications faites

- 12 pages × 2 langues : rendu complet, `dir="rtl"` en arabe, aucun caractère manquant.
- Captures : `shots/` (1440 px desktop, 390 px mobile, FR et AR).
- Aucune requête externe : polices système, icônes SVG en ligne, un seul accent.
