---
title: Enrichissement de la page La Région et correction 404
status: in_progress
priority: high
type: feature
tags: [content, region, navigation]
created_by: agent
---

## Notes
L'utilisateur a signalé une erreur 404 sur le lien "La Région". Il s'agit d'une erreur de lien (`/region` au lieu du véritable chemin `/la-region`) dans la barre de navigation et le footer.
Un volume important de contenu qualitatif a été fourni pour alimenter cette page : sites culturels, activités précises, marchés, adresses de restaurants avec détails, et domaines viticoles. 
Ce contenu doit être intégré en respectant la charte éditoriale haut de gamme (typo EB Garamond, fond lin, aération) pour ne pas surcharger la lecture. L'utilisation du composant `Tabs` actuel sera prolongée.

## Checklist
- [x] Corriger les liens `href="/region"` en `href="/la-region"` dans `src/components/Navigation.tsx` et `src/components/Footer.tsx`.
- [x] Dans l'onglet "Découvrir", intégrer les contacts des Offices de Tourisme (Albi, Gaillac), la Cité Épiscopale d'Albi, le Circuit des Bastides, et la liste des Musées Culturels & Patrimoniaux.
- [x] Dans l'onglet "Activité", remplacer le contenu de base par la liste détaillée fournie : Golf, Nautisme, Aventure, Randonnées, Sports mécaniques, Aériennes, Mobilité douce, et Bien-être sur place.
- [x] Ajouter un troisième onglet nommé "Terroir & Saveurs" (ou "Gastronomie").
- [x] Dans ce nouvel onglet, intégrer les horaires des Marchés Locaux d'Albi et de Gaillac.
- [x] Dans ce nouvel onglet, intégrer la liste des 18 restaurants "Coup de cœur" sous forme de grille de cartes épurée ou de liste structurée (affichant pour chacun : distance, téléphone, horaires/fermeture).
- [x] Dans ce nouvel onglet, ajouter la section sur le Vignoble Gaillacois (mention du VitiPass) et les 5 domaines viticoles recommandés.

## Acceptance
- Le clic sur "La Région" dans le menu et le footer affiche bien la page sans erreur 404.
- L'ensemble du texte fourni par l'utilisateur est intégré, lisible et bien structuré (sans gros blocs de texte compacts).
- La liste des restaurants est facilement consultable et affiche bien les spécificités (distance, horaires, contact).