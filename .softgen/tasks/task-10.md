---
title: Configuration globale SEO & JSON-LD
status: done
priority: urgent
type: chore
tags:
- seo
- config
- schema
---

## Notes
- Centralisation des métadonnées SEO globales, configuration (email, téléphone, coordonnées) et Schema.org BedAndBreakfast.
- Respect strict de la charte graphique globale, couleur de thème (#3A4B23) et domaine officiel (https://brindecocagne.fr).
- Gestion de l'indexation via la variable d'environnement `NEXT_PUBLIC_ALLOW_INDEXING`.

## Checklist
- [x] Configurer la langue globale de l'application HTML en français (`fr`).
- [x] Ajouter le favicon, l'icône Apple Touch (depuis le logo existant) et la couleur de thème de navigateur (#3A4B23).
- [x] Mettre en place un wrapper SEO global pour gérer dynamiquement Title, Description, Open Graph (site_name, locale, image 1200x630px du domaine en façade) et Twitter Cards.
- [x] Implémenter la balise meta robots conditionnelle (noindex/nofollow si l'indexation est masquée par l'environnement).
- [x] Injecter le schéma de données structurées JSON-LD `@type: "BedAndBreakfast"` avec les coordonnées complètes, équipements et infos de contact dans la disposition globale du site.
- [x] Ajouter un paragraphe court de présentation textuelle officielle de Brin de Cocagne dans le pied de page global du site.
---TASK:task-11.md:
