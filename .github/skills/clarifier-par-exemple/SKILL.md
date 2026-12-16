---
name: clarifier-par-exemple
description: Réduire une ambiguïté en construisant un exemple nominal, un contre-exemple et une limite. Utiliser quand une règle reste abstraite ou que plusieurs interprétations produisent des résultats différents.
---

# Clarifier par l’exemple

Statut : expérimental, non qualifié en session réelle.

## Problème

Une règle abstraite paraît consensuelle jusqu’à son application. Des exemples concrets
révèlent rapidement les frontières, exceptions et données manquantes.

## Signaux de déclenchement

- « Court », « récent », « valide », « accessible » ou « administrateur » n’a pas de seuil.
- Deux personnes approuvent la phrase mais décrivent des comportements différents.
- Le test ne peut pas être écrit sans inventer une valeur ou un état.

## Quand ne pas l’utiliser

- Quand le besoin exige une décision de politique explicite ; l’exemple ne vote pas à sa place.
- Quand un seul cas anecdotique risquerait d’être généralisé à toute la population.
- Pour remplacer des tests après l’implémentation.

## Méthode pas à pas

1. Écrire la règle en une phrase sans solution technique.
2. Construire un exemple nominal avec données minimales, action et résultat.
3. Construire un contre-exemple qui ressemble au nominal mais doit être refusé ou différent.
4. Tester les limites : vide, seuil exact, juste avant/après, donnée inconnue et répétition.
5. Comparer les résultats attendus et repérer chaque valeur encore devinée.
6. Transformer ces valeurs en décision, hypothèse étiquetée ou question bloquante.
7. Convertir les exemples stables en critères et scénarios de test.

## Exemple réaliste complet

Règle : « Une vidéo courte peut être publiée. »

- Nominal : source de 22 s, extrait final de 22 s → acceptée.
- Limite : source de 60 s, extrait sélectionné de 30 s → acceptée.
- Contre-exemple : source de 61 s → refusée avant transcodage.
- Erreur : source de 45 s sans extrait choisi → état incomplet, publication indisponible.

La phrase devient : « L’API accepte une source jusqu’à 60 s ; le front exige un extrait
final de 30 s maximum avant publication. » Les deux seuils ont des tests distincts.

## Contre-exemple et correction

**Mauvais** : « Exemple : une petite vidéo fonctionne. »

Il ne contient ni donnée, ni action, ni résultat. **Correction** : préciser durée source,
durée d’extrait, état du traitement, résultat attendu et message en cas de refus.

## Erreurs fréquentes

- Choisir uniquement le cas heureux.
- Utiliser un exemple tellement particulier qu’il cache la règle.
- Confondre exemple d’interface et décision métier.
- Oublier le seuil exact et tester seulement loin de la limite.

## Cas limites

- Valeur manquante versus valeur vide : résultats potentiellement différents.
- Front et API ont des seuils distincts : documenter les deux responsabilités.
- Exemple contenant une donnée réelle : remplacer par une fixture fictive.

## Critères de sortie

- Un nominal, un contre-exemple et au moins une limite sont écrits.
- Chaque exemple a entrée, action et résultat observable.
- Aucune valeur structurante n’est encore devinée.

## Format de résultat observable

Tableau `Cas | Données | Action | Résultat | Décision révélée`, suivi des critères dérivés.

## Auto-vérification

- [ ] Le contre-exemple est-il assez proche du nominal pour tester la frontière ?
- [ ] Ai-je couvert le seuil exact et une valeur adjacente ?
- [ ] Les données sont-elles fictives et minimales ?
- [ ] Une décision métier est-elle encore cachée dans l’exemple ?

## Sources

- [IREB, Requirements Elicitation Syllabus v3.2](https://cockpit.ireb.org/media/pages/downloads/cpre-requirements-elicitation-syllabus/a411224bf5-1733311665/cpre_elicitation_syllabus_en_3.2.pdf) — scénarios, storyboards, prototypes et niveaux d’abstraction.
- [IREB, Requirements Elicitation Handbook v2.1](https://cockpit.ireb.org/media/pages/downloads/cpre-requirements-elicitation-handbook/adc3d55045-1733311667/advanced_level_elicitation_handbook_en_v2.1.pdf) — sélection de techniques selon le problème d’élicitation.
