---
name: verifier-parcours-interface
description: Vérifier un parcours front dans un navigateur avec clavier, états et preuves reproductibles. Utiliser quand le changement touche navigation, focus, responsive ou comportement visible.
---

# Vérifier un parcours d’interface

Statut : expérimental, non qualifié en session réelle.

## Problème

Un composant peut passer ses tests simulés tout en échouant dans la navigation réelle, le
focus, une route ou un viewport étroit. La vérification doit reproduire l’usage sans corriger.

## Signaux de déclenchement

- Route, lien, formulaire, focus, état asynchrone ou responsive touché.
- Un critère contient « l’utilisateur voit, clique, saisit, revient ou récupère ».
- Une régression n’apparaît qu’en navigateur.

## Quand ne pas l’utiliser

- Pour tester une fonction pure ou un contrat de données isolé.
- Pour automatiser un service tiers non contrôlé.
- Pour remplacer une revue d’accessibilité spécialisée par un simple script.

## Méthode pas à pas

1. Reprendre critères et données contrôlées ; ne pas improviser un nouveau périmètre.
2. Commencer à la largeur mobile de la spec, puis vérifier desktop quand la disposition change.
3. Parcourir au clavier avant la souris : ordre, visibilité et cible du focus.
4. Utiliser rôles, noms accessibles et texte visible comme locators.
5. Vérifier nominal, erreur utile, retour et état vide pertinents.
6. Observer console et réseau lorsque le parcours appelle une ressource.
7. En cas d’échec, capturer étape, attendu, observé et reproductibilité sans modifier le produit.

## Exemple réaliste complet

Parcours du blog :

1. Ouvrir `/` à 375 px et presser Tab.
2. Vérifier que « Aller au contenu » reçoit le focus, puis Entrée déplace le focus sur « Sujets récents ».
3. Vérifier quatre articles, ouvrir « Forum du campus » par son nom accessible.
4. Constater le titre, la catégorie, l’auteur et l’état vide des commentaires.
5. Ouvrir `/topics/sujet-inconnu`, vérifier le titre d’erreur et le lien de retour.
6. Rejouer sur desktop sans dépendance entre tests.

## Contre-exemple et correction

**Mauvais** : sélectionner `.card:nth-child(1)` puis vérifier une classe CSS.

**Correction** : sélectionner le lien par rôle et nom, cliquer comme l’utilisateur et vérifier
le titre de la page obtenue. La structure CSS peut évoluer sans casser le contrat.

## Erreurs fréquentes

- Laisser un test dépendre du stockage ou de la navigation du test précédent.
- Utiliser un délai fixe à la place de l’auto-attente et d’une assertion observable.
- Tester uniquement le cas nominal à grand écran.
- Corriger silencieusement le code pendant la vérification.

## Cas limites

- Mouvement réduit : vérifier que l’information reste disponible.
- Zoom ou texte long : signaler les débordements, sans transformer le test en snapshot fragile.
- Réseau externe : simuler la réponse contrôlée ou déclarer la limite.
- Focus programmatique : vérifier l’élément actif, pas seulement le fragment URL.

## Critères de sortie

- Les étapes sont reproductibles sur données et environnement identifiés.
- Chaque verdict possède une observation ou trace.
- Les échecs restent séparés des correctifs proposés.

## Format de résultat observable

`Parcours` · `Viewport` · `Étapes` · `Attendu` · `Observé` · `Console/réseau` ·
`Verdict` · `Preuve` · `Limite`.

## Auto-vérification

- [ ] Ai-je commencé par le clavier et la largeur mobile définie dans la spec ?
- [ ] Les locators reflètent-ils ce que l’utilisateur perçoit ?
- [ ] Les tests sont-ils isolés ?
- [ ] Ai-je résisté à la correction silencieuse ?

## Preuve par critère

Garder le seuil défini par la spec comme contrôle produit. Pour un lot modifiant la mise en page, ajouter 320 pixels CSS et relever largeur, résultat et éventuelles exceptions de [WCAG 2.2, 1.4.10](https://www.w3.org/TR/WCAG22/#reflow). Pour un formulaire modifié, provoquer une erreur ordinaire et vérifier que le champ et l’erreur sont identifiables en texte ([3.3.1](https://www.w3.org/TR/WCAG22/#error-identification)). Indiquer les critères non vérifiés ; ne pas déclarer la conformité globale.

## Sources

- [Playwright, Best Practices](https://playwright.dev/docs/best-practices) — comportement visible, isolation et locators orientés utilisateur.
- [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) — clavier, noms accessibles et patterns de widgets.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — critères de clavier, focus, reflow et information perceptible.
