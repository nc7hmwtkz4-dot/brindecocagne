---
title: Mise à jour des tarifs et capacités des chambres
status: in_progress
priority: high
type: feature
tags: [content, pricing, rooms]
created_by: agent
---

## Notes
L'utilisateur a fourni une grille tarifaire stricte. Les prix haute/basse saison ainsi que le nombre d'occupants (pax max) doivent être mis à jour pour chaque chambre sur le site.

Grille :
- **Toulouse-Lautrec** (Max 2 pax) : Basse (90€ 1p / 100€ 2p), Haute (110€ 1p / 120€ 2p)
- **Lapérouse** (Max 2 pax) : Basse (100€ 1p / 110€ 2p), Haute (120€ 1p / 130€ 2p)
- **Safran** (Max 3 pax) : Basse (100€ 1p / 110€ 2p / 120€ 3p), Haute (120€ 1p / 130€ 2p / 140€ 3p)
- **Occitane** (Max 2 pax) : Basse (90€ 1p / 100€ 2p), Haute (110€ 1p / 120€ 2p)
- **Barbey d'Aurevilly** (Max 2 pax) : Basse (90€ 1p / 100€ 2p), Haute (110€ 1p / 120€ 2p)

## Checklist
- [ ] Mettre à jour les tarifs et lits/capacité pour Toulouse-Lautrec
- [ ] Mettre à jour les tarifs et lits/capacité pour Lapérouse
- [ ] Mettre à jour les tarifs et lits/capacité pour Safran
- [ ] Mettre à jour les tarifs et lits/capacité pour Occitane
- [ ] Mettre à jour les tarifs et lits/capacité pour Barbey d'Aurevilly
- [ ] Vérifier la cohérence sur la page des chambres (`chambres.tsx`) et la page d'accueil (`index.tsx`) si les prix y figurent.

## Acceptance
- Les tarifs affichés correspondent exactement au tableau fourni.
- Les capacités (pax) sont corrigées (notamment Safran à 3 pax, les autres à 2 pax).