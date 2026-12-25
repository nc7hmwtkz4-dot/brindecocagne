---
title: Optimisation next/image (Hero & Domaine)
status: in_progress
priority: high
type: chore
tags: [seo, performance, images]
created_by: agent
created_at: 2026-12-25T10:24:06Z
position: 16
---

## Notes
Le hero de la page d'accueil utilisait un `background-image` CSS (aucune optimisation automatique, pas de lazy-loading contrôlé, pas de format moderne). La section "Présentation du domaine" affichait un simple `div bg-muted` vide, sans photo réelle. La galerie de chambres (`chambres.tsx`) utilise déjà correctement `next/image` avec `fill` et `sizes` - pas de changement nécessaire là.
next.config.mjs a déjà un `images.remotePatterns` permissif, aucune modification de ce fichier n'est nécessaire (images locales dans /public).

## Checklist
- [x] Convertir le hero de l'accueil (background CSS) en composant `next/image` avec `priority` et `fill` pour une optimisation automatique (LCP).
- [x] Remplacer le placeholder vide de la section "Présentation du domaine" par la photo aérienne réelle du domaine (`/generated/hero-domaine.png`).
- [x] Vérifier que la galerie des chambres utilise déjà next/image de façon optimale (confirmé).

## Acceptance
Le hero et la section "Présentation du domaine" affichent des images réelles optimisées via next/image, avec alt text descriptif en français.