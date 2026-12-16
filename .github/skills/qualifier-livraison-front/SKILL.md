---
name: qualifier-livraison-front
description: Produire un verdict de livraison locale à partir des critères et preuves, sans publier ni autocorriger. Utiliser après implémentation et exécution des vérifications front.
---

# Qualifier une livraison front

Statut : expérimental, non qualifié en session réelle.

## Problème

« Les tests passent » ne dit pas quels critères sont prouvés, quel environnement a été utilisé
ni ce qui reste inconnu. La qualification doit distinguer prêt localement, à corriger et non vérifié.

## Signaux de déclenchement

- Haby retourne un lot avec fichiers et résultats de commandes.
- Une décision d’intégration dépend d’un verdict indépendant.
- Des preuves sont vertes mais certaines limites de parcours restent ouvertes.

## Quand ne pas l’utiliser

- Avant d’avoir les critères initiaux et la liste des changements.
- Pour autoriser automatiquement commit, push, publication ou déploiement.
- Pour masquer un test non exécuté derrière un build réussi.

## Méthode pas à pas

1. Reprendre le brief accepté ; refuser un critère ajouté après coup sans arbitrage.
2. Examiner fichiers et frontières touchés pour identifier les régressions plausibles.
3. Rejouer les preuves critiques indépendamment de l’implémentation annoncée.
4. Relier chaque critère à une commande, observation ou limite.
5. Classer : **réussi**, **à corriger**, **non vérifié** ou **hors périmètre**.
6. Pour un défaut reproductible, écrire impact, étapes minimales et résultat attendu sans corriger.
7. Produire le verdict local et rappeler les actions externes non autorisées.

## Exemple réaliste complet

Qualification du refactor Atomic Design :

- Réussi : trois agents et dix skills validés par checker.
- Réussi : arborescence et tokens validés ; aucune valeur arbitraire ciblée.
- Réussi : 6 tests unitaires/intégration et 6 E2E mobile/desktop.
- Non vérifié : découverte automatique de Nafy dans une vraie session Copilot.
- Hors périmètre : API, commit, remote et déploiement.
- Verdict : **prêt pour revue locale, non qualifié pour publication**.

## Contre-exemple et correction

**Mauvais** : « Build vert, livraison terminée. »

**Correction** : préciser critères couverts, commandes, parcours réel, gaps et niveau exact du
verdict. Un build prouve compilation et génération, pas clavier ni activation d’agent.

## Erreurs fréquentes

- Reprendre sans preuve le résultat de l’implémenteur.
- Mélanger défaut produit et limite d’environnement.
- Employer « validé » pour une configuration seulement présente sur disque.
- Ajouter un correctif pendant la revue puis conserver le même verdict.

## Cas limites

- Avertissement non bloquant : documenter fréquence et impact, ne pas le cacher.
- Test instable : répéter, isoler et classer non fiable plutôt que vert.
- Preuve impossible localement : proposer une vérification alternative et garder le gap.
- Changement documentaire : vérifier liens, structure et cohérence plutôt qu’un E2E sans rapport.

## Critères de sortie

- Chaque critère a un statut et une preuve ou limite.
- Les échecs sont reproductibles et transmis sans modification silencieuse.
- Le verdict ne confère aucune permission externe implicite.

## Format de résultat observable

Table `Critère | Statut | Preuve | Écart | Risque`, puis `Verdict`, `Limites`,
`Actions externes non réalisées` et `Prochain geste`.

## Auto-vérification

- [ ] Ai-je rejoué les preuves critiques moi-même ?
- [ ] Chaque « réussi » est-il relié à une observation ?
- [ ] Les gaps sont-ils distingués des défauts ?
- [ ] Le verdict évite-t-il toute autorisation implicite ?

## Sources

- [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — portefeuille de tests et distinction des niveaux comme pratique, pas norme.
- [Playwright, Best Practices](https://playwright.dev/docs/best-practices) — tests isolés et centrés sur le résultat utilisateur.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — critères testables pour qualifier les preuves d’accessibilité annoncées.
