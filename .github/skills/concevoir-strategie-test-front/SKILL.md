---
name: concevoir-strategie-test-front
description: Construire une stratégie de test front proportionnée aux risques et critères. Utiliser avant la vérification d’un lot qui touche comportement, architecture, états ou parcours navigateur.
---

# Concevoir une stratégie de test front

Statut : expérimental, non qualifié en session réelle.

## Problème

Une liste de commandes génériques ne prouve rien si aucun test n’est relié à un risque ou
critère. À l’inverse, tout mettre en E2E rend le diagnostic lent et fragile.

## Signaux de déclenchement

- Le lot possède plusieurs critères ou niveaux : composant, intégration, route, navigateur.
- Un état d’erreur, une permission ou une limite peut échapper au cas nominal.
- Le changement structure l’architecture ou les tokens sans modifier directement le texte visible.

## Quand ne pas l’utiliser

- Pour ajouter des scénarios « pour faire complet » sans risque identifié.
- Pour remplacer l’exécution réelle des tests.
- Pour traiter la pyramide comme une norme ou imposer un nombre fixe par niveau.

## Méthode pas à pas

1. Lister critères d’acceptation, invariants et régressions plausibles.
2. Classer chaque risque par impact, probabilité et détectabilité.
3. Choisir le niveau le moins coûteux qui observe réellement le comportement.
4. Ajouter nominal, négatif et limite seulement quand ils révèlent une frontière utile.
5. Réserver Playwright aux contrats navigateur : navigation, focus, rendu, intégration de route.
6. Définir données contrôlées, environnement, commande et résultat attendu.
7. Identifier explicitement ce qui restera non vérifié et pourquoi.

## Exemple réaliste complet

Lot : refactor Atomic Design et tokens.

| Risque | Niveau | Preuve |
|---|---|---|
| dossier ou import manquant | checker Node | `check:architecture` échoue ciblé |
| carte ne rend plus le sujet | composant | rôle `article`, titre et lien visibles |
| repository et page divergent | intégration | liste et détail partagent la fixture |
| lien d’évitement perd le focus | E2E | Tab, Entrée, cible focalisée |
| route inconnue régresse | E2E | 404 et lien de retour visibles |

Le build couvre la compilation App Router ; il ne remplace pas le test du focus.

## Contre-exemple et correction

**Mauvais** : « Faire 20 unit tests et 10 E2E. »

**Correction** : partir des cinq risques observables, choisir un niveau par risque et éviter
de dupliquer le même contrat dans trois suites sans bénéfice.

## Erreurs fréquentes

- Tester l’implémentation privée plutôt que le comportement rendu.
- Dupliquer le même parcours en « fonctionnel » et « E2E » sous deux noms.
- Oublier les données de test et dépendre d’un serveur extérieur instable.
- Considérer l’absence de bug observé comme une couverture exhaustive.

## Cas limites

- Code purement documentaire : checker de liens et structure peut suffire.
- Refactor sans comportement annoncé : conserver les tests existants et ajouter seulement le contrat architectural.
- Risque d’accessibilité : une assertion DOM ne remplace pas toujours le parcours clavier réel.

## Critères de sortie

- Chaque scénario cite un critère ou risque.
- Chaque niveau a une raison et une commande réelle.
- Les gaps et limites de preuve sont écrits avant exécution.

## Format de résultat observable

Table `ID | Critère/risque | Niveau | Données | Commande | Résultat attendu | Limite`.

## Auto-vérification

- [ ] Chaque test peut-il échouer pour une raison métier ou utilisateur utile ?
- [ ] Ai-je choisi le niveau le plus proche et le moins coûteux ?
- [ ] Les E2E restent-ils isolés et centrés sur le visible ?
- [ ] Les angles non pertinents sont-ils justifiés ?

## Technique de test et preuve

Choisir la technique selon le risque : classes d’équivalence pour les entrées de comportement similaire ; juste avant, sur et juste après un seuil ordonné lorsque cela est pertinent ; table de décision quand le résultat dépend d’une combinaison de conditions. Relier chaque test à l’identifiant du critère, à l’attendu et à la preuve observée. Ne pas présenter un cas non joué comme réussi. [ISTQB CTFL v4.0.1, chapitre 4](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf).

## Sources

- [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — métaphore et pratique de granularité, pas norme.
- [Testing Library, Guiding Principles](https://testing-library.com/docs/guiding-principles/) — DOM et usage utilisateur plutôt qu’instances.
- [Playwright, Best Practices](https://playwright.dev/docs/best-practices) — isolation, comportement visible et locators résilients.
