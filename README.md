# Vibe Coding – Site public + administration

Plateforme web de présentation et de gestion des inscriptions à la formation
**« Vibe Coding – Vibe Coder en gardant le contrôle »** (Bobo-Dioulasso, Burkina Faso).

Le projet est organisé en **deux applications indépendantes** :

- `site/` — Application React/Vite qui contient **le site public ET l'espace d'administration**.
  L'administration est accessible via une **URL spéciale** (route dédiée), pas depuis le menu public.
- `api/` — API REST Node.js/Express connectée à MongoDB.
- `README.md` — ce guide.

> L'ancien dossier `admin/` a été fusionné dans `site/`. Il n'y a plus qu'un seul frontend à builder/déployer.

---

## 1. Prérequis

- Node.js ≥ 18 (testé avec Node 24)
- npm ≥ 9
- MongoDB (Atlas recommandé en production)

---

## 2. Structure

```text
VIBE-CODING-FORMATION/
├── site/                          # Frontend public + admin
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/            # Navbar, Footer du site
│   │   │   ├── sections/          # Sections de la landing page
│   │   │   └── ui/                # Brand, ThemeToggle
│   │   ├── admin/                 # Espace admin (chargé uniquement sur l'URL spéciale)
│   │   │   ├── AdminApp.jsx
│   │   │   ├── components/layout/ # Layout admin
│   │   │   ├── context/           # Auth JWT
│   │   │   ├── lib/api.js         # Client Axios
│   │   │   └── pages/             # Login, Dashboard, Inscriptions, Analytics, Paramètres
│   │   ├── context/ThemeContext.jsx
│   │   ├── data/                  # ✅ Toutes les données modifiables
│   │   ├── hooks/useVisit.js
│   │   └── lib/api.js             # Client API du formulaire public
│   ├── .env.example
│   └── package.json
├── api/                           # Backend / API REST
│   ├── src/
│   │   ├── config/ controllers/ models/ routes/ middlewares/ services/ utils/ validators/
│   │   ├── app.js
│   │   └── server.js
│   ├── scripts/initAdmin.js
│   ├── .env.example
│   └── package.json
└── README.md
```

---

## 3. Thème clair / sombre

- **Thème clair activé par défaut**, thème sombre disponible en secondaire.
- Bouton de bascule ☀️/🌙 dans la navigation du site et dans l'en-tête de l'administration.
- Le choix est mémorisé dans `localStorage` (`vibe-theme`).
- Les couleurs sont pilotées par des variables CSS dans `site/src/index.css`
  (`:root` = clair, `.dark` = sombre). Tailwind utilise ces variables (`bg`, `bg2`, `card`, `text`, `muted`, `electric`, `cyan`, `line`).
- Le script inline de `site/index.html` applique le thème avant le premier rendu (évite le flash).
- Pour changer le thème par défaut : `site/src/data/config.js` → `theme.defaultTheme`.

---

## 4. URL spéciale de l'administration

L'administration n'est pas accessible depuis le site public. Elle est servie sur une route dédiée :

```text
http://localhost:5173/console-vibe-2027
```

La page de connexion est :

```text
http://localhost:5173/console-vibe-2027/login
```

Pour changer cette URL, modifiez **un seul fichier** :

```js
// site/src/data/config.js
export const siteConfig = {
  adminPath: '/console-vibe-2027', // ← remplacez par votre URL
  theme: { defaultTheme: 'light', storageKey: 'vibe-theme' },
};
```

> ⚠️ Cette URL « discrète » n'est pas un mécanisme de sécurité : toutes les routes
> admin de l'API sont protégées par **JWT** et le compte admin est stocké en base.
> Choisissez une URL difficile à deviner et gardez vos identifiants secrets.

En production, configurez le serveur statique pour renvoyer `index.html` sur toutes
les routes (SPA fallback), notamment `/console-vibe-2027/*`.

---

## 5. Données modifiables (site fortement personnalisable)

Tout est centralisé dans `site/src/data/` — voir aussi `site/src/data/README.md`.

| Fichier | À modifier pour… |
|---|---|
| `config.js` | URL spéciale admin, thème par défaut |
| `formation.js` | Nom, description, dates, lieu, durée, places, tarifs, textes du hero et boutons |
| `modules.js` | Programme complet (10 modules, objectifs, contenu, compétences) |
| `trainers.js` | Formateurs : nom, rôle, bio, spécialités, photo, portfolio, GitHub, LinkedIn |
| `technologies.js` | Technologies et outils IA affichés |
| `images.js` | Images (hero, logo, avatar) + descriptions/`alt` |
| `faq.js` | Questions/réponses |
| `contacts.js` | Téléphones/WhatsApp et informations de contact |

Les profils de formateurs fournis sont des **démonstrations fictives** (`isDemo: true`).
Remplacez-les par les vraies informations et retirez le badge.

Une photo vide affiche automatiquement un avatar élégant avec les initiales.

---

## 6. Installation

```bash
# API
cd api
npm install

# Frontend (site + admin)
cd ../site
npm install
```

---

## 7. Configuration des variables d'environnement

Des fichiers `.env` locaux ont déjà été créés pour le développement. Les fichiers `.env`
sont ignorés par Git : ne les committez jamais.

### API (`api/.env`)

| Variable | Description |
|---|---|
| `PORT` | Port de l'API (`5000`) |
| `NODE_ENV` | `development` ou `production` |
| `MONGODB_URI` | URI MongoDB (Atlas) — la base utilisée est `vibe-coding-formation` |
| `JWT_SECRET` | Secret long et aléatoire |
| `JWT_EXPIRES_IN` | Durée du token (`7d`) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Utilisés **uniquement** pour créer le premier admin |
| `FRONTEND_URL` | Origine autorisée du frontend (CORS) |
| `ADMIN_URL` | Origine autorisée de l'admin (même origine que le site, car fusionné) |

Configuration Atlas utilisée (nom de base changé pour `vibe-coding-formation`) :

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/vibe-coding-formation?retryWrites=true&w=majority&appName=Cluster0
```

### Frontend (`site/.env`)

| Variable | Description |
|---|---|
| `VITE_API_URL` | URL de base de l'API (`http://localhost:5000`) |

---

## 8. MongoDB

- Base configurée : **`vibe-coding-formation`** sur le cluster Atlas fourni.
- Le fichier `api/.env` contient l'URI réelle (non versionnée).
- L'API crée les collections automatiquement.
- En production, utilisez MongoDB Atlas et restreignez les accès réseau à l'IP du serveur API.

---

## 9. Créer le premier administrateur

Aucun compte admin par défaut n'est créé dans le code. Le script utilise les variables
d'environnement :

```bash
cd api
npm run init-admin
```

Le script crée le compte si l'email n'existe pas et n'écrase jamais un compte existant.
Les identifiants de développement se trouvent dans `api/.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`).
**Changez-les après la première connexion** (ou via `npm run init-admin` après suppression du compte).

---

## 10. Lancer en développement

Deux terminaux suffisent désormais.

### Terminal 1 — API

```bash
cd api
npm run dev
```

→ `http://localhost:5000` — test : `GET /api/health`

### Terminal 2 — Site public + admin

```bash
cd site
npm run dev
```

→ `http://localhost:5173` (site public)
→ `http://localhost:5173/console-vibe-2027` (administration)

Si le port 5173 est occupé, Vite choisit un autre port ; dans ce cas, utilisez l'URL
affichée dans le terminal et mettez à jour `FRONTEND_URL`/`ADMIN_URL` si nécessaire.

---

## 11. Build et déploiement

### Frontend (`site/`)

```bash
cd site
npm run build     # génère site/dist
npm run preview   # prévisualisation locale du build
```

Déployez `site/dist` sur Vercel, Netlify, Cloudflare Pages, Nginx…
**Important :** activez le fallback SPA vers `index.html` pour que l'URL admin fonctionne
après rechargement. Exemple Nginx :

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

Variables au moment du build :

```env
VITE_API_URL=https://api.votre-domaine.com
```

### API (`api/`)

```bash
cd api
npm install
npm start
```

Variables de production :

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://.../vibe-coding-formation?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=<secret_fort>
JWT_EXPIRES_IN=7d
FRONTEND_URL=https://votre-domaine.com
ADMIN_URL=https://votre-domaine.com
```

Puis, une seule fois, initialisez l'admin :

```bash
npm run init-admin
```

> Les variables `VITE_*` sont figées au build : tout changement nécessite un rebuild du frontend.

---

## 12. Fonctionnalités

### Site public
- Landing page dark/light premium, navigation sticky, menu mobile, animations au défilement.
- Hero, présentation, programme (10 modules), déroulement, formateurs, technologies, tarifs, résultats, FAQ, contact, footer.
- Formulaire d'inscription connecté à l'API : validation front/back, doublons email, anti double-soumission, confirmation.
- Suivi anonyme des visites.
- SEO de base, favicon, responsive.

### Administration (URL spéciale)
- Connexion JWT, affichage/masquage du mot de passe, routes protégées.
- Dashboard : visiteurs uniques, visites, inscriptions, statuts, graphiques (visites, inscriptions, niveaux, technologies).
- Inscriptions : recherche, filtres, tri, pagination, fiche détaillée, changement de statut, suppression, export CSV.
- Analytics : visites, uniques, évolution journalière, pages, sources.
- Paramètres : profil, mot de passe, déconnexion.
- Les données proviennent de la vraie base MongoDB (aucune statistique fictive).

### API
- Helmet, CORS, rate limiting, validation `express-validator`, gestion d'erreurs.
- Modèles : `Registration`, `Visit`, `Admin` (bcrypt).
- Routes publiques : `POST /api/registrations`, `POST /api/visits`, `GET /api/public/stats`.
- Routes admin protégées JWT : auth, dashboard, analytics, inscriptions, export CSV.

---

## 13. Dépannage

- **CORS** : `FRONTEND_URL` et `ADMIN_URL` doivent correspondre à l'origine réelle du frontend.
  En développement, les origines `localhost` sont tolérées.
- **Connexion admin impossible** : vérifiez `MONGODB_URI`, `JWT_SECRET`, puis `npm run init-admin`.
- **URL admin en 404 après déploiement** : activez le fallback SPA.
- **Formulaire en erreur** : vérifiez `VITE_API_URL`, que l'API tourne et que MongoDB est connecté.
- **Thème clair non appliqué** : vérifiez `localStorage` (`vibe-theme`) et que `index.html` n'a pas été modifié.
