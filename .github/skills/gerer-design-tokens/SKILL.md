---
name: gerer-design-tokens
description: Centraliser les décisions visuelles réutilisables en tokens CSS sémantiques. Utiliser lors d’un nouveau composant, d’une valeur visuelle répétée ou d’une évolution cohérente du thème.
---

# Gérer les design tokens

Statut : expérimental, non qualifié en session réelle.

## Problème

Des couleurs, espacements et durées dispersés deviennent vite contradictoires. Un token doit
exprimer une décision réutilisable, pas masquer chaque valeur technique derrière un nom arbitraire.

## Signaux de déclenchement

- Une même décision visuelle apparaît dans plusieurs modules CSS.
- Une valeur doit évoluer sans recherche-remplacement globale.
- Le nom métier ou sémantique est plus stable que sa valeur actuelle.

## Quand ne pas l’utiliser

- Pour `0`, `100%`, un breakpoint ou une contrainte technique locale justifiée.
- Pour les couleurs de catégories issues des données métier dynamiques.
- Pour prétendre implémenter tout le format DTCG dans un simple fichier CSS.

## Méthode pas à pas

1. Inventorier couleurs, typographie, espaces, rayons, ombres, mouvements et tailles partagées.
2. Séparer la décision sémantique (`--color-text-muted`) de l’usage local (`.meta`).
3. Choisir des noms décrivant le rôle, pas la teinte ou le composant du jour.
4. Définir les custom properties dans une source importée globalement.
5. Remplacer les valeurs répétées ; conserver une exception seulement si elle est technique et documentée.
6. Vérifier cascade, héritage, focus, mode mouvement réduit et contraste.
7. Faire échouer le contrôle statique sur une nouvelle valeur visuelle brute ciblée.

## Exemple réaliste complet

```css
:root {
  --color-canvas: #f7f7f5;
  --color-text: #191919;
  --space-component: 1rem;
  --radius-surface: 0.5rem;
}

.card {
  color: var(--color-text);
  padding: var(--space-component);
  border-radius: var(--radius-surface);
}
```

La carte consomme des rôles stables. Un point de catégorie reçoit sa couleur métier via une
custom property locale ; il ne transforme pas chaque catégorie en token de thème.

## Contre-exemple et correction

**Mauvais** : `--blue-7` dans un composant et `padding: 17px` ailleurs.

**Correction** : déterminer le rôle (`--color-link`, `--space-card`) et choisir une valeur de
l’échelle. Si `17px` répond à une contrainte externe unique, la documenter plutôt que créer
`--space-17`.

## Erreurs fréquentes

- Nommer les tokens d’après une couleur alors que le rôle peut changer.
- Dupliquer la même valeur sous plusieurs noms sans différence sémantique.
- Utiliser un token comme excuse pour un système surdimensionné.
- Oublier que les custom properties suivent la cascade et héritent par défaut.

## Cas limites

- Les variables ne s’emploient pas dans les conditions de media queries : les breakpoints restent des exceptions explicites.
- Une valeur `currentColor` peut être préférable à un nouveau token pour hériter du texte.
- Le mouvement réduit exige un token ou une règle globale, pas la suppression d’informations.

## Critères de sortie

- Une seule source contient les décisions visuelles réutilisables.
- Les composants ciblés consomment des noms sémantiques.
- Les exceptions sont rares, techniques et acceptées par le checker.

## Format de résultat observable

Inventaire `Décision | Token | Valeur | Consommateurs | Exception`, suivi du résultat du
contrôle architecture/tokens.

## Auto-vérification

- [ ] Le nom décrit-il un rôle plutôt qu’une valeur actuelle ?
- [ ] Ce token est-il réellement partagé ou durable ?
- [ ] Les couleurs métier dynamiques restent-elles dans les données ?
- [ ] Ai-je testé cascade, focus et mouvement réduit ?

## Sources

- [Design Tokens Format Module 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) — rapport final stable du Design Tokens Community Group ; ce n’est pas une Recommandation W3C.
- [MDN, Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) — déclaration, cascade, héritage, `var()` et limite dans les media queries.
