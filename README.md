# Kairos — Front

Interface web de **Kairos**, plateforme interne de gestion de demandes de projet.
Les employés déposent des dossiers pendant des campagnes, une commission les approuve ou les refuse, et les administrateurs gèrent les campagnes, leurs phases et les utilisateurs.

En production : https://kairos.moraneta.fr

Ce dépôt contient uniquement le front. L'API est dans le dépôt BACK.

## Stack

- Vue 3 (`<script setup>`, sans TypeScript)
- Vue Router 5 (chargement différé des pages, protection des routes par rôle)
- Pinia 3 (état d'authentification)
- Tailwind CSS v4 + DaisyUI v5 (thème sombre « kairos » défini dans `src/assets/main.css`)
- Vite 8
- Three.js (animations, chargé à la demande, désactivé si l'utilisateur réduit les animations ou sans WebGL)
- Sentry (`@sentry/vue`, surveillance des erreurs)

## Démarrage

Prérequis : Node.js 24 et l'API Kairos lancée (voir le README du dépôt BACK).

```
npm install
npm run dev
```

L'application est servie sur http://localhost:5173.

### Configuration

| Variable | Rôle | Valeur en développement |
|---|---|---|
| `VITE_API_URL` | Adresse de l'API | `http://localhost:3000` (fichier `.env.development`) |
| `VITE_SENTRY_DSN` | DSN Sentry du front (public par nature) | vide : Sentry désactivé |

### Scripts

| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Prévisualisation du build |

## Docker et publication

Construire et lancer le front :

```sh
docker build -t kairos-front .
docker run --rm -p 8080:80 kairos-front
```

Le build utilise `/api` par défaut. Un proxy inverse doit transmettre ce préfixe à l'API en le retirant. Pour une autre adresse, utilisez `docker build --build-arg VITE_API_URL=<adresse> -t kairos-front .` : la valeur est intégrée au build et ne peut pas être changée au lancement du conteneur. Les fichiers `.env*` sont exclus du contexte Docker.

Un push de tag `v*` déclenche le build et publie l'image `ghcr.io/<propriétaire>/kairos-front` avec les tags correspondants et `latest`.

## Déploiement

Un tag `v*` lance trois jobs : `build` (compilation), `publish` (image sur GHCR, avec le DSN Sentry fourni en argument de build depuis le secret `VITE_SENTRY_DSN`) puis `deploy`.
Ce dernier, dans l'environnement GitHub `production`, ouvre une connexion SSH, crée un contexte Docker vers le serveur (variable `MASTER_HOST`, secrets `SSH_PRIVATE_KEY` et `SSH_KNOWN_HOSTS`) et met à jour le service `kairos_front` avec la nouvelle image, puis vérifie que le site répond. Le back doit être déployé en premier.

## Rôles et pages

| Rôle | Pages |
|---|---|
| Employé / Manager | Tableau de bord, nouvelle demande (4 étapes), mes demandes |
| Commission | Dossiers à examiner, tous les dossiers (avec export CSV), détail avec décision et commentaires |
| Administrateur | Tableau de bord (chiffres clés et répartition par statut), tous les dossiers (avec export CSV), gestion des phases et création de campagne, utilisateurs (rôles, suspension, invitation) |

La page `/invitation/:token` est publique : elle permet à un utilisateur invité de choisir son mot de passe.
Un utilisateur qui ouvre une page qui ne correspond pas à son rôle est renvoyé vers sa page d'accueil.

## Structure

```
src/
├── assets/          Thème Tailwind / DaisyUI
├── components/
│   ├── ui/          Composants génériques (AppButton, AppInput, AppSelect, AppBadge,
│   │                AppCard, AppAvatar, AppStat, AppStepper, AppModal, AppAsync,
│   │                LoginBackground, SuccessBurst)
│   ├── layout/      AppLayout, AppSidebar, AppTopbar
│   └── dossier/     DossierTable, DossierExplorer, StatusBars
├── composables/     useAuth, useApi, useLoader
├── config/          Menus par rôle, libellés (statuts, phases, rôles)
├── router/          Routes et guards
├── services/        Appels HTTP (fetch)
├── stores/          Store Pinia d'authentification
├── utils/           Formatage (euros, dates, noms), export CSV
└── views/           Pages (auth, employee, commission, admin)
```

## Concepts Vue utilisés

- **Props, emits et `defineModel`** : `AppInput`, `AppSelect`, `AppModal` (`v-model`), `DossierTable` (événement `select`).
- **Slots** : `AppLayout` (contenu de page), `AppModal` (slots nommés `title` et `actions`), `DossierTable` (slot `empty`), `AppAsync`.
- **Composables** : `useAuth` (connexion, déconnexion, utilisateur courant), `useApi` (appels authentifiés), `useLoader` (chargement et erreurs).
- **Pinia** : le store `auth` garde le jeton et l'utilisateur.
- **Router** : lazy loading de toutes les pages, `meta.roles` et garde de navigation.
- **Formulaires** : validation avec messages d'erreur (connexion, nouvelle demande en 4 étapes, création de campagne, invitation).

## Limites connues

- Le jeton JWT est stocké dans le `localStorage` : simple, mais exposé en cas de faille XSS. Piste d'amélioration : cookie `httpOnly` avec protection CSRF.
- Les changements de rôle et les suspensions ne sont effectifs qu'à la prochaine connexion (le rôle est lu dans le jeton, valable 8 h).
- Pas de pièces jointes, pas de notifications par e-mail : l'invitation d'un utilisateur donne un lien à transmettre à la main.
- Pas de tests automatisés côté front.
- Les animations Three.js sont décoratives : elles sont désactivées si l'utilisateur a demandé de réduire les animations ou si WebGL n'est pas disponible.
- L'export CSV porte sur les dossiers déjà chargés par la page (filtres inclus).

## Pour le rendu :

- Lien Figma : https://www.figma.com/make/L3UxL36NL18jHufuEAYNce/Design-Delphes-project-management-platform?code-node-id=0-9&p=f&t=MUimt1jSPXwz2ULF-0&fullscreen=1
- Comptes utilisateurs pour la démo :
    - DemoAdmin@kairos.fr MDP : Demo123!
    - DemoEmploye@kairos.fr MDP : Demo123!
    - DemoCommission@kairos.fr MDP : Demo123!
