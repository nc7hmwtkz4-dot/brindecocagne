---
title: Intégration de la charte graphique officielle
status: done
priority: urgent
type: chore
tags: [design-system, theme, typography, logos]
---

## Notes
Implémentation complète de la charte graphique en se basant sur le document PDF et les logos fournis. Les variables de couleurs HSL doivent être mises à jour, ainsi que les polices Google Fonts associées (Jost, Lato, Courier Prime). Les images des logos sont déjà disponibles dans le dossier `public/`.

## Checklist
- [x] Configurer `globals.css` et `tailwind.config.ts` pour charger et utiliser les 3 nouvelles typographies : Jost (Titres), Lato (Corps de texte) et Courier Prime (Détails).
- [x] Mettre à jour les variables `:root` dans `globals.css` avec la nouvelle palette (Vert Cyprès pour `--primary`, Crème Lin pour `--background`, Ardoise Charbon pour `--foreground`, Sauge du Tarn et Ocre Safran pour les accents).
- [x] Mettre à jour le composant Navigation/Header pour utiliser le fichier `BrindeCocagne_Vert_fondSans_carre.png` sur fond clair, ou `BrindeCocagne_Blanc_fondSans_carre.png` sur l'image héro de l'accueil.
- [x] Mettre à jour le composant Footer pour qu'il ait un fond sombre (Vert Cyprès ou Ardoise) et intègre le logo négatif (`BrindeCocagne_Blanc_fondSans_carre.png` ou `BrindeCocagne_Blanc_fondVert_carre.png`).
- [x] Ajuster le style des boutons et des cartes (boutons en Vert Cyprès, cartes avec fond Blanc Pur et légère bordure Sauge du Tarn via les tokens sémantiques).

## Acceptance
- Le site entier s'affiche avec le fond Crème Lin et les textes en Ardoise Charbon.
- Les titres utilisent bien la police Jost, et les paragraphes la police Lato.
- Les nouveaux logos de la charte sont visibles dans l'en-tête et le pied de page, sans distorsion.