---
title: Page d'attente "Coming Soon" et Protection
status: in_progress
priority: high
type: feature
tags: [coming-soon, middleware, preview-access]
---

## Notes
Mise en place du mode "Site en construction" avec un bypass pour l'administrateur. Le middleware doit bloquer l'accès au site principal sans gêner les requêtes API ou le chargement des ressources (images, polices).

## Checklist
- [ ] Créer la page d'attente avec le logo Brin de Cocagne, le message "Site en construction - Retrouvez nous en 2027 !" et un formulaire de capture d'email.
- [ ] Ajouter une case à cocher RGPD explicite et obligatoire sous le champ email ("J'accepte que mon adresse email soit conservée pour être tenu informé de l'ouverture...").
- [ ] Créer un middleware Next.js (`src/middleware.ts`) qui redirige tout le trafic vers la page d'attente, à l'exception des utilisateurs possédant le cookie d'accès administrateur.
- [ ] Créer un point d'entrée secret (API route `/api/preview`) qui génère ce cookie d'accès administrateur et redirige vers l'accueil.