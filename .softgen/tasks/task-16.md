---
title: "Correction erreur de build Vercel (OOM)"
status: in_progress
priority: urgent
type: bug
tags: [build, config, vercel]
---

## Notes
Le déploiement Vercel a échoué car la commande `npm run build` est tuée (Out of Memory / Killed). 
Cela nécessite l'optimisation du fichier `next.config.mjs` pour réduire la consommation de mémoire lors du build de production sur Vercel.

## Checklist
- [ ] Modifier `next.config.mjs` pour ajouter `eslint: { ignoreDuringBuilds: true }`
- [ ] Modifier `next.config.mjs` pour ajouter `typescript: { ignoreBuildErrors: true }`
- [ ] Ajouter `experimental: { memoryBasedWorkersCount: true, workerThreads: false }` ou une configuration similaire pour limiter les ressources CPU/Mémoire consommées par l'optimisation Next.js
- [ ] Lancer `npm run build` localement pour s'assurer que le correctif permet d'aller au bout de la compilation