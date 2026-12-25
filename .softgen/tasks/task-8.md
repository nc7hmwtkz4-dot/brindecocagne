---
title: Base de données Supabase et RGPD
status: done
priority: high
type: feature
tags: [database, rgpd, waitlist]
---

## Notes
Stockage des emails de la liste d'attente dans la table Supabase `waitlist_subscribers`, avec RLS limitée à l'insertion anonyme (aucune lecture publique possible).

## Checklist
- [x] Créer la table Supabase `waitlist_subscribers` (email unique, consentement RGPD, date) avec RLS (insertion anonyme uniquement, aucune lecture publique).
- [x] Créer le service `src/services/waitlistService.ts` qui insère l'email soumis dans la table, avec gestion de l'erreur "déjà inscrit".
- [x] Câbler le formulaire de la page d'attente à ce service, avec gestion des états (chargement, succès, erreur, email déjà inscrit).
- [x] Mettre à jour le texte de la page "Politique de confidentialité" pour inclure la collecte, le traitement et la durée de conservation des emails de la liste d'attente.