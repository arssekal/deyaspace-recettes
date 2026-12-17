# DeyaSPACE – Mon carnet de recettes

Application React + Vite connectée à Supabase pour consulter, rechercher et créer des recettes de cuisine.

## Comment lancer votre projet sur un ordinateur

```bash
git clone https://github.com/ton-user/deyaspace-recettes.git
cd deyaspace-recettes
npm install
cp .env.example .env
```

Renseigner les variables suivantes dans le fichier `.env` :

```env
VITE_SUPABASE_URL=votre_url_supabase
VITE_SUPABASE_PUBLISHABLE_KEY=votre_cle_supabase
```

Puis lancer le projet :

```bash
npm run dev
```

L'application est disponible sur :

```text
http://localhost:5173
```

## Ce que j'ai réussi à faire, et ce qui m'a posé problème

### Ce que j'ai réussi à faire

- Affichage des recettes lues depuis Supabase (plus de JSON local).
- Détails d'une recette : ingrédients et étapes.
- Recherche par titre.
- Filtres par catégorie (Entrée / Plat / Dessert).
- Formulaire de création de recette avec validation côté client.
- Authentification Supabase : seuls les utilisateurs connectés peuvent ajouter une recette.
- Design responsive (ordinateur, tablette et mobile).
- Déploiement en ligne (Vercel / Netlify).

### Ce qui n'a pas été fait

- Calculateur de portions.
- Suppression et modification de recettes.

### Ce qui m'a posé problème

- **Permissions Supabase :** les nouvelles tables nécessitent une configuration des permissions Data API. Il a fallu configurer les droits GRANT et les politiques RLS.
- **Double couche GRANT + RLS :** comprendre que les permissions SQL et les politiques de sécurité RLS sont deux mécanismes indépendants a été une difficulté.

## Les outils d'IA que j'ai utilisés et pour quoi faire

### ChatGPT (OpenAI)

- Aide à la conception de l'architecture React (composants, state et effects).
- Assistance dans le développement des composants React et du CSS.
- Aide à la configuration de Supabase : SQL, permissions, politiques RLS et authentification.
- Explication et résolution de problèmes techniques.
- Aide à la rédaction et à l'organisation de la documentation du projet.

Le code généré a été étudié, testé et adapté au projet.
