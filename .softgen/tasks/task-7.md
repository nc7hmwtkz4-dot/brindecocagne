---
title: Page d'attente "Coming Soon" et Protection
status: done
priority: high
type: feature
tags: [coming-soon, middleware, preview-access]
---

## Notes
Mise en place du mode "Site en construction" avec un bypass pour l'administrateur. Le middleware bloque l'accès au site principal sans gêner les requêtes API ou le chargement des ressources (images, polices).

## Checklist
- [x] Créer la page d'attente avec le logo Brin de Cocagne, le message "Site en construction - Retrouvez nous en 2027 !" et un formulaire de capture d'email.
- [x] Ajouter une case à cocher RGPD explicite et obligatoire sous le champ email ("J'accepte que mon adresse email soit conservée pour être tenu informé de l'ouverture...").
- [x] Créer un middleware Next.js (`src/middleware.ts`) qui redirige tout le trafic vers la page d'attente, à l'exception des utilisateurs possédant le cookie d'accès administrateur.
- [x] Créer un point d'entrée secret (API route `/api/preview`) qui génère ce cookie d'accès administrateur et redirige vers l'accueil.

## Acceptance
- Un visiteur anonyme arrivant sur n'importe quelle page du site est redirigé vers "/coming-soon".
- En visitant "/api/preview?secret=<clé>", l'agent obtient un cookie qui débloque l'accès complet au site pendant 90 jours.