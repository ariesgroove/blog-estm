---
name: concevoir-architecture-atomic
description: Organiser une interface React avec Atomic Design comme modèle mental, sans multiplier les wrappers. Utiliser pour refactoriser ou concevoir des composants réutilisables et des pages App Router.
---

# Concevoir une architecture Atomic Design

Statut : expérimental, non qualifié en session réelle.

## Problème

Un écran monolithique rend les responsabilités difficiles à enseigner et tester. L’excès
inverse — un dossier et un composant pour chaque balise — ajoute de la navigation sans valeur.

## Signaux de déclenchement

- Une page mélange accès aux données, composition, répétitions et styles détaillés.
- Le même motif sémantique apparaît dans plusieurs cartes ou pages.
- Un cours doit rendre visibles les frontières sans imposer un framework de composants.

## Quand ne pas l’utiliser

- Pour classer mécaniquement chaque fonction utilitaire ou repository.
- Pour forcer les cinq niveaux dans une fonctionnalité qui n’en utilise que deux.
- Pour déplacer du code stable sans gain de lisibilité, réutilisation ou testabilité.

## Méthode pas à pas

1. **Partir de la page** : identifier données, régions, parcours et états visibles.
2. **Tracer les responsabilités** : données et règles hors composants ; composition dans l’interface.
3. **Repérer les unités fonctionnelles** : un atome reste utile seul, une molécule forme une petite unité, un organisme porte une région.
4. **Définir le template** : structure de page recevant données et composants sans connaître le chargement.
5. **Garder la page App Router mince** : récupération serveur, paramètres, erreurs et assemblage du template.
6. **Vérifier les deux sens** : chaque partie a un rôle ; la page reste compréhensible comme un tout.
7. **Refuser le faux niveau** : si un composant ne clarifie rien, garder le HTML dans son parent.

## Exemple réaliste complet

Pour la page d’accueil du blog :

| Niveau | Élément | Responsabilité |
|---|---|---|
| Atom | `CategoryDot` | marque visuelle dynamique, cachée aux technologies d’assistance |
| Molecule | `CategoryLabel` | couleur et libellé métier cohérents |
| Molecule | `TopicCard` | titre, extrait, auteur, catégorie et lien |
| Organism | `TopicList` | région nommée, état vide et collection de cartes |
| Organism | `CategoryNavigation` | navigation sémantique des catégories fixes |
| Template | `BlogIndexTemplate` | en-tête, navigation, contenu et lien d’évitement |
| Page | `app/page.tsx` | charge les sujets via repository et fournit le template |

Les niveaux collaborent ; on peut partir de la page pour découvrir les composants puis
revenir au tout. Ce n’est pas une pipeline de fabrication linéaire.

## Contre-exemple et correction

**Mauvais** : créer `ParagraphAtom`, `HeadingAtom` et `ArticleMolecule` uniquement pour
remplacer trois balises natives. **Correction** : garder les balises natives dans `TopicCard`
et extraire seulement `CategoryLabel`, réutilisé sur liste et détail.

## Erreurs fréquentes

- Confondre dossier Atomic et architecture métier.
- Faire dépendre un atome du repository ou d’une route.
- Placer la récupération de données dans un template visuel.
- Considérer « organism » comme synonyme de grand composant.

## Cas limites

- Un composant peut changer de niveau avec le contexte ; documenter la responsabilité, pas une vérité absolue.
- Un composant unique mais complexe peut mériter une extraction pour ses états ou tests.
- Les pages dynamiques gardent paramètres et `notFound()` au niveau App Router.

## Critères de sortie

- Chaque extraction réduit une responsabilité, une duplication ou un coût de test.
- La page conserve les frontières serveur/client et le parcours initial.
- Aucun niveau n’existe seulement pour compléter la liste des cinq.

## Format de résultat observable

Table `Niveau | Composant | Entrées | Responsabilité | Réutilisation`, puis arbre de fichiers
et décisions « extrait / conservé dans le parent ».

## Auto-vérification

- [ ] Puis-je expliquer chaque composant sans parler de sa taille ?
- [ ] Les données restent-elles derrière le repository et la page serveur ?
- [ ] Ai-je évité les wrappers sans comportement ?
- [ ] Le parcours existant est-il couvert par les mêmes tests ?

## Sources

- [Brad Frost, Atomic Design Methodology](https://atomicdesign.bradfrost.com/chapter-2/) — cinq niveaux concurrents et modèle mental non linéaire.
- [Next.js, App Router](https://nextjs.org/docs/app) — pages, layouts, Server Components et organisation par fichiers.
