---
name: implementer-lot-nextjs
description: Implémenter un lot Next.js ou React déjà cadré avec frontières serveur/client, test ciblé et preuves locales. Utiliser uniquement après acceptation du brief et des critères.
---

# Implémenter un petit lot Next.js

## Problème

Une modification locale peut casser une route, déplacer une donnée sensible vers le client ou
faire passer un test sans couvrir le parcours. Le lot doit rester borné et démontrable.

## Signaux de déclenchement

- Brief accepté avec comportement, fichiers ou surface et critères d’acceptation.
- Changement App Router, composant React, repository, styles ou test du front.
- Correctif reproductible reformulé par Nafy après un verdict de Bineta.

## Quand ne pas l’utiliser

- Avant résolution d’une ambiguïté métier, permission ou périmètre.
- Pour une simple explication sans modification.
- Pour modifier les droits du service central depuis une interface publique.

## Méthode pas à pas

1. Lire règles, workflow, brief, fichiers proches et tests existants.
2. Cartographier la frontière : page serveur, composant, domaine, repository et données exposées.
3. Choisir le plus petit changement cohérent ; noter les exclusions.
4. Ajouter un test qui échoue pour le comportement visé lorsque pertinent.
5. Implémenter sans déplacer secret, autorisation ou validation métier vers le client.
6. Refactoriser seulement après le test vert ; préserver HTML natif, focus et états.
7. Lancer test ciblé, checkers, lint, typage, tests, build et E2E proportionnés au risque.
8. Rendre décisions, fichiers, preuves et limites ; ne jamais annoncer la vérification indépendante.

## Exemple réaliste complet

Lot : extraire la liste des sujets en organisme Atomic Design.

- Frontière : `app/page.tsx` charge via repository ; le template reçoit des données déjà résolues.
- Test rouge : la nouvelle composition doit exposer quatre `article` et un lien nommé.
- Code : `TopicCard` reçoit un `Topic`, `TopicList` reçoit `Topic[]`, aucun accès réseau dans les composants.
- Régression : le lien d’évitement cible toujours la région focalisable.
- Preuves : Vitest ciblé, typecheck, build puis Playwright mobile/desktop.

## Contre-exemple et correction

**Mauvais** : ajouter `use client` à toute la page pour faciliter une future interaction.

**Correction** : garder la page et les composants statiques côté serveur ; introduire une
frontière client uniquement au composant interactif quand le comportement existe.

## Erreurs fréquentes

- Modifier des fichiers hors périmètre « pendant qu’on y est ».
- Confondre build vert et critère utilisateur vérifié.
- Tester une classe CSS plutôt qu’un rôle, un nom ou un résultat visible.
- Masquer un échec avec `any`, une assertion ou un test affaibli.

## Cas limites

- Route dynamique inconnue : préserver `notFound()` et son test.
- API indisponible : ne pas inventer un faux succès permanent.
- Cache ou préchargement : suivre la version installée et ses guides locaux.
- Changement visuel : vérifier la largeur cible de la spec, le clavier, le focus et le mouvement réduit selon le risque.

## Critères de sortie

- Le comportement ciblé est vert et les régressions utiles passent.
- Les frontières serveur/client et domaine/données restent explicites.
- Aucun fichier, permission ou action externe hors lot n’a été touché.

## Format de résultat observable

`Décisions` · `Fichiers` · `Test rouge/vert` · `Commandes et résultats` · `Limites` ·
`Points à transmettre à Bineta`.

## Auto-vérification

- [ ] Le lot correspond-il exactement au brief accepté ?
- [ ] Un composant client est-il réellement nécessaire ?
- [ ] Les tests observent-ils le comportement utilisateur ?
- [ ] Ai-je distingué implémentation et vérification indépendante ?

## Choisir un patron, pas l’imposer

Repérer une pression concrète : dépendance externe qui fuit, comportement qui varie ou duplication réelle. Comparer une solution directe avec un patron : composition React pour assembler des parties, Adaptateur pour isoler une API des composants, Stratégie uniquement si plusieurs comportements interchangeables sont effectivement nécessaires. Réutiliser une frontière déjà présente avant d’en créer une. Consigner problème, choix, alternative rejetée, coût et test ; accepter « aucun patron » si la solution directe est meilleure.

Exemple : adapter le format d’une réponse API derrière l’accès aux données et vérifier que le rendu reste inchangé. Ne pas transformer la simple liste de sujets en hiérarchie de composants artificielle. [React : composition et alternatives](https://react.dev/learn/passing-data-deeply-with-context) ; [Catalogue de patrons de Fowler](https://martinfowler.com/eaaCatalog/). Atomic Design organise des composants ; ce n’est pas une obligation d’introduire un patron logiciel.

## Sources

- [Next.js, App Router](https://nextjs.org/docs/app) — structure, navigation et frontières Server/Client Components.
- [React, Reacting to Input with State](https://react.dev/learn/reacting-to-input-with-state) — état minimal et interface déclarative.
- [Testing Library, Guiding Principles](https://testing-library.com/docs/guiding-principles/) — tests proches de l’usage réel.

## Mise en ligne

Suivre le [guide de déploiement](../../../README.md#mise-en-ligne). Vérifier la configuration propre au site, le domaine et le retour arrière. Communiquer la version et l’URL à Bineta.
