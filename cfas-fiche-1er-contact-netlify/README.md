# CFAS Auvergne — Fiche 1er contact (Package Netlify)

Ce package permet de déployer la fiche de 1er contact sur **Netlify** avec **stockage partagé intégré** (`@netlify/blobs`) : toutes les personnes disposant du lien voient et complètent la même liste de fiches, sans base de données externe à configurer.

## Contenu du package
- `netlify.toml` : configuration du build, des fonctions serverless et de la route `/api/fiches`.
- `package.json` : déclare `@netlify/blobs` (installé automatiquement par Netlify lors du déploiement).
- `netlify/functions/fiches.mjs` : API serverless qui lit, ajoute, modifie et supprime les fiches dans le stockage Netlify Blobs.
- `index.html` : formulaire complet avec filtre par antenne et exports Excel (`.xlsx`).

## Déploiement sur Netlify
1. Décompressez cette archive dans un dossier (ou poussez-la sur un dépôt GitHub / GitLab).
2. Déployez sur Netlify via **Import from Git** (ou via la commande `netlify deploy --prod` avec Netlify CLI).
   > *Remarque :* le glisser-déposer manuel d'un dossier dans l'interface web Netlify n'exécute pas `npm install` pour `@netlify/blobs`. Utilisez **Import from Git** ou `netlify deploy --prod`.

## Option : protéger l'accès par un mot de passe (recommandé RGPD)
1. Dans Netlify, ouvrez votre site > **Site configuration > Environment variables**.
2. Ajoutez la variable `APP_PASSWORD` avec le mot de passe choisi pour l'équipe CFAS.
3. Redéployez le site : un mot de passe sera automatiquement demandé à l'ouverture de la page.
