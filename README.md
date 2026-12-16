# DeyaSPACE – Mon carnet de recettes

## Installation

npm install
cp .env.example .env # renseigner VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY
npm run dev

## Fonctionnalités réalisées

- [x] Affichage des recettes depuis Supabase
- [x] Détails (ingrédients + étapes)
- [x] Recherche par titre
- [x] Formulaire de création avec validation
- [x] Design éditorial culinaire (Option A)
- [ ] Bonus : filtres catégorie, calculateur portions, déploiement

## Difficultés rencontrées

- Configuration RLS Supabase (policies anon)
- Gestion des JSONB pour ingredients/etapes

## Outils IA utilisés

ChatGPT (OpenAI) — aide à la conception du design, au code React et à la configuration Supabase. Tout le code a été compris, testé et adapté.