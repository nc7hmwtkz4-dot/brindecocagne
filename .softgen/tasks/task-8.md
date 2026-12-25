---
title: Base de données Supabase et RGPD
status: in_progress
priority: high
type: feature
tags: [database, rgpd, waitlist]
---

## Notes
Création du stockage des emails de la liste d'attente. L'intégration nécessite que Supabase soit connecté au projet Softgen.

## Checklist
- [ ] Configurer le client Supabase dans le projet (`src/lib/supabase.ts`).
- [ ] Créer la route d'API (`/api/subscribe`) qui insère l'email soumis dans une table "waitlist" de Supabase (email, date, consentement).
- [ ] Câbler le formulaire de la page d'attente à cette API, avec gestion des états (chargement, succès, erreur, email déjà inscrit).
- [ ] Mettre à jour le texte de la page "Politique de confidentialité" pour inclure la collecte, le traitement et la durée de conservation des emails de la liste d'attente.