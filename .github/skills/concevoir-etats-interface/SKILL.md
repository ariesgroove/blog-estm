---
name: concevoir-etats-interface
description: Énumérer et concevoir les états visibles d’un composant ou parcours React avant sa logique. Utiliser pour formulaires, chargements, traitements asynchrones, erreurs et contenus vides.
---

# Concevoir les états d’interface

Statut : expérimental, non qualifié en session réelle.

## Problème

Une interface dessinée seulement dans son état réussi masque souvent vide, attente, erreur,
indisponibilité et reprise. Ces états deviennent alors des conditions dispersées et incohérentes.

## Signaux de déclenchement

- Le composant dépend d’une requête, validation, upload ou traitement asynchrone.
- Un bouton change de disponibilité selon des données ou permissions.
- Les critères parlent de succès sans décrire l’échec ou la reprise.

## Quand ne pas l’utiliser

- Pour introduire `useState` dans un composant purement statique.
- Pour stocker une valeur dérivable des props ou données pendant le rendu.
- Pour remplacer une règle métier serveur par un simple état visuel.

## Méthode pas à pas

1. Énumérer les états que l’utilisateur peut réellement percevoir.
2. Nommer les événements qui font passer d’un état à l’autre.
3. Supprimer les variables redondantes et représenter les combinaisons impossibles par un statut unique.
4. Décrire pour chaque état : contenu, action disponible, focus, annonce et moyen de reprise.
5. Préférer HTML natif ; ajouter ARIA seulement quand la sémantique native ne suffit pas.
6. Prototyper les états avec des props avant de brancher la logique.
7. Tester transitions nominales, erreur, double action et retour à un état stable.

## Exemple réaliste complet

Upload vidéo d’un sujet :

| État | Vue | Action | Reprise |
|---|---|---|---|
| `idle` | zone de sélection et contraintes | choisir un fichier | aucune |
| `invalid` | erreur liée au fichier | choisir un autre fichier | focus sur l’erreur puis contrôle |
| `ready` | durée détectée et aperçu | choisir l’extrait | remplacer le fichier |
| `processing` | progression textuelle | aucune double soumission | annulation si contratée |
| `success` | dérivé WebM prêt | publier | revenir à l’édition |
| `error` | cause utile sans secret | réessayer | conserver la sélection valide |

Le statut principal empêche `loading=true` et `error=true` simultanément. Les contraintes de
60 s source et 30 s publié restent validées côté serveur même si le front les explique.

## Contre-exemple et correction

**Mauvais** : trois booléens `isLoading`, `isSuccess`, `hasError` pouvant être vrais ensemble.

**Correction** : un statut discriminant et les données associées à chaque branche ; dériver
la disponibilité des boutons depuis ce statut.

## Erreurs fréquentes

- Spinner sans texte ni durée perçue.
- Message d’erreur sans action de reprise.
- Focus laissé sur un contrôle disparu après succès.
- Désactiver un bouton sans expliquer la condition manquante.

## Cas limites

- Réponse tardive après abandon : ignorer ou annuler proprement.
- Double clic : verrouiller l’action idempotente, pas toute la page.
- Mouvement réduit : conserver l’information sans animation indispensable.
- Erreur serveur : ne jamais afficher stack trace, clé ou détail interne.

## Critères de sortie

- Tous les états atteignables et transitions ont une représentation cohérente.
- Chaque erreur possède une reprise ou une limite explicite.
- Le clavier, le focus et les annonces sont définis pour les transitions importantes.

## Format de résultat observable

Table `État | Déclencheur | Vue | Actions | Focus/annonce | Sortie`, suivie des transitions
interdites et des tests associés.

## Auto-vérification

- [ ] Ai-je couvert vide, attente, succès, erreur et reprise pertinents ?
- [ ] Une combinaison d’états impossible peut-elle être représentée ?
- [ ] Le focus reste-t-il utile après chaque transition ?
- [ ] La validation serveur reste-t-elle la source d’autorité ?

## Vérifications d’accessibilité liées au lot

Pour une erreur détectée dans un formulaire, nommer le champ concerné et décrire l’erreur en texte (WCAG 2.2, [3.3.1](https://www.w3.org/TR/WCAG22/#error-identification)). Pour une mise en page responsive vérifier, lorsque pertinent, la redistribution à 320 pixels CSS sans perte d’information ni défilement dans les deux dimensions, sauf exceptions prévues ([1.4.10](https://www.w3.org/TR/WCAG22/#reflow)).

## Sources

- [React, Reacting to Input with State](https://react.dev/learn/reacting-to-input-with-state) — énumérer les états visuels, leurs déclencheurs et retirer l’état redondant.
- [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) — noms accessibles, clavier et sémantique des widgets.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — critères testables de perception, utilisation au clavier, focus et erreurs.
