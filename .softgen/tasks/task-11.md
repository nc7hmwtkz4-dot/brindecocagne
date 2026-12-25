---
title: Sitemap dynamique & Robots.txt
status: in_progress
priority: high
type: chore
tags:
- seo
- routing
---

## Notes
- Le projet utilisant Next.js Page Router, les fichiers XML et TXT doivent être générés dynamiquement par le serveur.
- Domaine de base : https://brindecocagne.fr.

## Checklist
- [x] Générer une route dynamique pour `/sitemap.xml` listant toutes les pages publiques (Accueil, La Maison, Les Chambres, La Région, Contact) avec les bonnes priorités (1.0 pour accueil, 0.9 ou 0.8 pour le reste) et fréquences de mise à jour.
- [x] Générer une route dynamique pour `/robots.txt` réagissant à la variable d'environnement d'indexation (Disallow all complet vs Allow all pointant vers le sitemap).
---TASK:task-
