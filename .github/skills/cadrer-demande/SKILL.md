---
name: cadrer-demande
description: Transformer une demande de travail front-end en lot borné et vérifiable. Utiliser lorsque l’objectif est clair mais que le périmètre, les critères ou les permissions doivent être explicités.
---

# Cadrer une demande

Statut : expérimental, non qualifié en session réelle.

## Problème

Une demande compréhensible peut encore cacher des frontières floues : résultat attendu,
fichiers autorisés, comportement observable, décision métier ou action externe. Cadrer évite
qu’une implémentation techniquement correcte réponde à une autre question.

## Signaux de déclenchement

- La demande contient un verbe d’action : créer, corriger, refactoriser, tester ou documenter.
- Plusieurs interprétations changeraient les tests ou le résultat visible.
- Le travail touche permissions, données, publication ou autre dépôt.

## Quand ne pas l’utiliser

- Pour une salutation, une définition ou une question sans mutation : répondre directement.
- Pour remplacer une décision métier absente par une préférence technique.
- Pour produire un dossier exhaustif lorsque trois critères suffisent.

## Méthode pas à pas

1. **Extraire les faits** : citer ce qui est explicitement demandé et ce qui est observé dans le dépôt.
2. **Nommer le résultat** : une phrase testable du point de vue utilisateur ou mainteneur.
3. **Borner** : inclus, exclus, fichiers ou surfaces, permissions et actions externes interdites.
4. **Lister les invariants** : métier, sécurité, accessibilité, données et compatibilité à préserver.
5. **Écrire les critères** : chaque critère associe condition, action et résultat observable.
6. **Classer les inconnues** : hypothèse réversible ou question bloquante.
7. **Décider** : si l’inconnue change métier, permission ou périmètre, poser une seule question ; sinon consigner l’hypothèse.

## Exemple réaliste complet

Demande : « Réorganise la liste des sujets avec Atomic Design. »

- Faits : liste, détail et tests existent ; les catégories sont fixes.
- Résultat : les mêmes quatre sujets restent navigables après séparation des composants.
- Inclus : composants, styles, documentation et tests concernés.
- Exclus : API, authentification, identité visuelle et publication.
- Critères : la page affiche quatre articles ; le lien d’évitement garde le focus ; lint,
  typage, tests, build et E2E passent.
- Hypothèse : la hiérarchie Atomic Design est pédagogique, pas une obligation de créer un wrapper par niveau.

Sortie : lot déléguable sans question supplémentaire.

## Contre-exemple et correction

**Mauvais** : « Moderniser toute l’interface et améliorer l’UX. »

Ce brief ne définit ni surface, ni état, ni preuve. **Correction** : « Sur la page d’accueil,
extraire la liste et la navigation en composants, conserver le contenu et vérifier clavier,
375 px et quatre sujets. Aucun changement de marque. »

## Erreurs fréquentes

- Confondre exigence et solution pressentie.
- Accumuler des questions dont la réponse ne changerait aucun test.
- Oublier les exclusions et laisser le lot dériver vers l’API ou la publication.
- Écrire « accessible » sans comportement clavier ou focus vérifiable.

## Cas limites

- Une demande urgente ne supprime pas les permissions.
- Un bug reproductible fournit déjà une partie du cadrage : ne pas réinterroger l’intention.
- Deux critères contradictoires exigent un arbitrage, pas une moyenne inventée.

## Critères de sortie

- Objectif unique, périmètre borné, invariants et exclusions écrits.
- Chaque critère peut être relié à une preuve.
- Aucune ambiguïté métier, permission ou périmètre n’est masquée.

## Format de résultat observable

`Faits` · `Résultat attendu` · `Inclus/Exclus` · `Contraintes` · `Critères` ·
`Hypothèses` · `Question bloquante éventuelle`.

## Auto-vérification

- [ ] Un autre agent peut-il exécuter le lot sans deviner ?
- [ ] Les actions externes sont-elles explicitement autorisées ou interdites ?
- [ ] Chaque critère décrit-il un résultat observable ?
- [ ] Ai-je posé au plus une question réellement bloquante ?

## Brief transmissible

Pour chaque lot, donne : objectif et contexte utile ; inclus/exclus ; contraintes et permissions ; critères numérotés (condition, action, résultat) ; preuve attendue. Une préférence non confirmée reste une hypothèse. Le brief doit pouvoir être exécuté sans deviner une règle métier.

Si le besoin ou la solution reste ouvert, explore deux ou trois options, compare-les selon le besoin, le coût et les risques, puis recommande-en une. Pas de brainstorming si la demande est déjà claire.

Repères : [Double Diamond](https://www.designcouncil.org.uk/resources/framework-for-innovation) pour explorer puis décider ; [ISO/IEC/IEEE 29148](https://www.iso.org/standard/72089.html) comme référence d’ingénierie des exigences, sans déclaration de conformité ; [formulation de prompts](https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt) pour des consignes explicites.

## Sources

- [IREB, Requirements Elicitation Handbook v2.1](https://cockpit.ireb.org/media/pages/downloads/cpre-requirements-elicitation-handbook/adc3d55045-1733311667/advanced_level_elicitation_handbook_en_v2.1.pdf) — classification et choix de techniques d’élicitation.
- [IREB, Requirements Elicitation Syllabus v3.2](https://cockpit.ireb.org/media/pages/downloads/cpre-requirements-elicitation-syllabus/a411224bf5-1733311665/cpre_elicitation_syllabus_en_3.2.pdf) — problèmes, objectifs, scénarios et niveaux d’abstraction.
