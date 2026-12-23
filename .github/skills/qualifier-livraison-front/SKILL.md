---
name: qualifier-livraison-front
description: Vérifier les critères de livraison avant et après mise en ligne. Utiliser après implémentation et exécution des vérifications front.
---

# Qualifier une livraison front

## Problème

« Les tests passent » ne dit pas quels critères sont prouvés, quel environnement a été utilisé
ni ce qui reste inconnu. Distinguer les contrôles locaux des vérifications sur le site publié.

## Signaux de déclenchement

- Haby retourne un lot avec fichiers et résultats de commandes.
- Une décision d’intégration dépend d’un verdict indépendant.
- Des preuves sont vertes mais certaines limites de parcours restent ouvertes.

## Quand ne pas l’utiliser

- Avant d’avoir les critères initiaux et la liste des changements.
- Pour choisir un hébergeur à la place du responsable du projet.
- Pour masquer un test non exécuté derrière un build réussi.

## Méthode pas à pas

1. Reprendre le brief accepté ; refuser un critère ajouté après coup sans arbitrage.
2. Examiner fichiers et frontières touchés pour identifier les régressions plausibles.
3. Rejouer les preuves critiques indépendamment de l’implémentation annoncée.
4. Relier chaque critère à une commande, observation ou limite.
5. Classer : **réussi**, **à corriger**, **non vérifié** ou **hors périmètre**.
6. Pour un défaut reproductible, écrire impact, étapes minimales et résultat attendu sans corriger.
7. Si une mise en ligne est prévue, vérifier le build et le retour arrière. Après publication, rejouer les parcours critiques et identifier la version vérifiée.

## Exemple réaliste complet

Exemple de vérification après mise en ligne du blog sur une URL de préproduction.

- Ouvrir un sujet depuis la liste puis recharger son URL directement.
- Si le lien direct renvoie 404 alors que la navigation interne fonctionne, relever le chemin et la version, puis corriger le routage avant de promouvoir cette version.
- Rejouer les deux accès sur mobile et bureau. Confirmer la publication seulement après observation du résultat sur le domaine prévu.

## Contre-exemple et correction

**Mauvais** : « Build vert, livraison terminée. »

**Correction** : préciser critères couverts, commandes, parcours réel, gaps et niveau exact du
verdict. Un build prouve compilation et génération, mais ne vérifie ni le clavier ni la disponibilité du site.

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
`Environnement et version contrôlés` et `Prochain geste`.

## Auto-vérification

- [ ] Ai-je rejoué les preuves critiques moi-même ?
- [ ] Chaque « réussi » est-il relié à une observation ?
- [ ] Les gaps sont-ils distingués des défauts ?
- [ ] Le verdict évite-t-il toute autorisation implicite ?

## Sources

- [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — portefeuille de tests et distinction des niveaux comme pratique, pas norme.
- [Playwright, Best Practices](https://playwright.dev/docs/best-practices) — tests isolés et centrés sur le résultat utilisateur.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — critères testables pour qualifier les preuves d’accessibilité annoncées.
