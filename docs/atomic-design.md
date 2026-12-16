# Atomic Design et tokens du template

Ce projet utilise les cinq niveaux d’Atomic Design comme **modèle mental** pour parler de
responsabilités et de composition. Ce n’est ni une pipeline linéaire, ni une obligation de
créer un composant à chaque niveau pour chaque fonctionnalité. On peut partir d’une page,
identifier une région utile, puis extraire seulement les unités qui gagnent en clarté,
réutilisation ou testabilité.

## Les cinq niveaux

| Niveau | Question | Exemple du projet |
|---|---|---|
| Atom | Quelle unité visuelle minimale garde une fonction ? | `CategoryDot` |
| Molecule | Quelle petite combinaison forme une unité cohérente ? | `CategoryLabel`, `TopicCard` |
| Organism | Quelle région autonome structure une partie de page ? | `TopicList`, `CategoryNavigation` |
| Template | Comment les régions s’assemblent-elles sans charger les données ? | `BlogIndexTemplate` |
| Page | Où les données, paramètres et erreurs App Router sont-ils résolus ? | `app/page.tsx`, `app/topics/[slug]/page.tsx` |

Exemple minimal : la page charge les sujets via le repository et les passe au template. Le
template compose `CategoryNavigation` et `TopicList`. La liste crée des `TopicCard`, chaque
carte réutilise `CategoryLabel`, qui associe le libellé à `CategoryDot`.

Une simple balise native reste dans son parent quand son extraction n’ajoute ni contrat ni
réutilisation. Les contrats métier et repositories ne sont pas classés comme composants UI.

## Tokens

[`tokens.css`](../src/styles/tokens.css) est la source de vérité des décisions visuelles
réutilisables : couleurs sémantiques, typographie, espacements, rayons, ombres, mouvements
et contraintes partagées. Les modules CSS consomment ces noms avec `var()`.

Exceptions intentionnelles :

- `0`, pourcentages et unités de grille nécessaires au layout ;
- breakpoints, car les custom properties ne sont pas utilisables dans les conditions de media queries ;
- couleurs des catégories, qui sont des données métier fixes fournies au point visuel par une custom property locale.

Le contrôle `npm run check:architecture` valide l’arborescence, l’import global des tokens et
les valeurs visuelles brutes ciblées hors de la source de vérité.

## Sources

- [Brad Frost, Atomic Design Methodology](https://atomicdesign.bradfrost.com/chapter-2/)
- [Design Tokens Format Module 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) — rapport final stable d’un Community Group, pas une Recommandation W3C.
- [MDN, Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
