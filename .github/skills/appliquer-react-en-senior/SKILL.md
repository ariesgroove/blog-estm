---
name: appliquer-react-en-senior
description: Décider, implémenter et vérifier une pratique React sur un lot Next.js App Router. Utiliser pour état, effets, formulaires, composition, frontières serveur/client, performance ou API React récente.
---

# Développer en React avec des choix vérifiables

Statut : expérimental et non qualifié en session réelle.

## Problème
Une API connue n’est pas forcément la bonne pour un parcours donné. Préserver la simplicité, la correction et le rendu avant d’optimiser.

## Signaux de déclenchement
- Changement d’un composant interactif, d’un formulaire, d’un flux de données ou de la frontière serveur/client.
- Proposition de lazy loading, d’un Hook récent, de mémoïsation ou d’un patron.

## Quand ne pas l’utiliser
- Pour une correction purement rédactionnelle ou un lot FastAPI sans impact React.
- Ne pas transformer une documentation de version en autorisation de mettre à jour les dépendances.

## Méthode pas à pas
1. **Identifier** la version verrouillée de React/React DOM, la version de Next.js, le routeur et l’activation réelle du Compiler. En cas de doute, distinguer déclaré, installé et testé. Ne pas ajouter une API non supportée.
2. **Classer** le problème : rendu, état, événement, synchronisation externe, latence ou frontière serveur/client. Lire uniquement la page officielle liée à ce choix.
3. **Partir de la solution directe.** Préférer composition et props locales ; introduire un adaptateur ou une stratégie seulement si une frontière ou plusieurs comportements réels le justifient.
4. **Traiter** les états et erreurs visibles ; rendre les règles serveur non contournables par le client. Ajouter le contrôle utilisateur le plus court qui prouve le résultat.
5. **Mesurer** avant/après si le changement prétend améliorer la performance. À défaut, dire « non mesuré ». Ne pas modifier la configuration ni les dépendances sans validation.

### Décisions à prendre en revue
| Situation | Faire | Éviter / preuve |
|---|---|---|
| Valeur calculée à partir des props ou de l’état | Calcul pendant le rendu ; un événement utilisateur déclenche son propre traitement | Pas de copie synchronisée par effet ; vérifier que la vue change à la bonne interaction |
| Abonnement, connexion, minuterie | Effet avec nettoyage et dépendances exactes ; vérifier sous Strict Mode | Ne pas supprimer une dépendance pour taire le lint. `useEffectEvent` seulement pour du code non réactif appelé depuis un effet, si la version et le lint le prennent en charge |
| Liste, formulaire, état partagé | Clé stable issue des données ; état au plus proche du besoin ; réducteur pur si transitions liées | Pas d’index pour une liste réordonnée, ni de mutation directe, ni de Context global par défaut |
| Frontière App Router | Server Components par défaut ; Client Components pour événements, état ou API navigateur | Ne pas marquer la page entière `use client` par facilité ; pas de secret ni de client serveur dans le bundle client |
| Composant client lourd, rarement ouvert | Chargement ciblé via `lazy` au niveau du module + `Suspense`, ou `next/dynamic` selon le cas Next.js | Pas de lazy loading pour le contenu critique et pas de découpage systématique ; vérifier le chargement avant/après et le repli |
| Interaction lente pendant un calcul/rendu | Identifier le goulet ; `useDeferredValue` pour laisser une vue dérivée prendre du retard, `useTransition` pour un rendu non urgent | Ne pas utiliser une transition pour piloter l’état de l’input contrôlé ; ni l’un ni l’autre ne remplace un debounce réseau |
| Calcul coûteux objectivé | Mesurer avec le Profiler ; vérifier le Compiler avant `useMemo`, `useCallback` ou `memo` manuels | Pas de mémoïsation générale ni de dépendance à un cache pour la correction |
| Envoi asynchrone, interface optimiste | `useActionState` si l’action retourne un état attendu ; `useOptimistic` si l’état provisoire est réconciliable | Tester succès et échec avec rollback ou message ; ne pas doubler la même source de vérité, ni remplacer les vérifications serveur |
| Donnée lente ou sous-arbre masqué | `Suspense` pour une source compatible ; `Activity` si la version est compatible et si préserver l’état caché est utile | `Suspense` n’attend pas un `fetch` déclenché dans un effet ; ne pas masquer une erreur avec un indicateur de chargement |

## Exemple réaliste complet
Un aperçu optionnel du blog embarque un éditeur lourd. Garder la liste et le titre immédiatement disponibles, charger l’éditeur seulement à l’ouverture et afficher un état d’attente local. Tester ouverture, fermeture, erreur et clavier ; dans un build de production, comparer les ressources chargées avant et après le clic.

## Contre-exemple et correction
Ne pas retarder tout le formulaire ni copier les résultats filtrés dans un état alimenté par `useEffect`. Garder le formulaire direct et calculer `topics.filter(...)` pendant le rendu. Si le coût est réellement mesuré, traiter le calcul ou la priorité avant de multiplier les Hooks.

## Erreurs fréquentes
- Appeler un Hook conditionnel ordinaire ; ne pas assimiler les règles particulières de `use` aux autres Hooks.
- Lancer un effet pour une action utilisateur ou utiliser `useId` comme clé de liste.
- Promettre qu’une optimisation réduit le bundle sans analyser de build de production.

## Cas limites
- Connexion lente : le repli reste lisible ; le chargement et l’erreur sont séparés.
- Liste filtrée ou réordonnée : un brouillon reste attaché au bon sujet.
- API récente absente : garder une solution compatible et expliquer ce qu’il faudrait vérifier pour l’adopter.

## Critères de sortie
Comportement attendu vérifié, choix proportionné, disponibilité des API justifiée et limites de preuve explicites.

## Format de résultat observable
Décision → alternative écartée → source officielle → test ou mesure → résultat et limite.

## Auto-vérification
- [ ] Le rendu est-il pur, l’état non dupliqué et chaque effet justifié par une synchronisation externe ?
- [ ] La frontière serveur/client et les contraintes d’accessibilité sont-elles préservées ?
- [ ] Les gains annoncés sont-ils mesurés, et les régressions pertinentes rejouées ?

## Sources
- [Règles React](https://react.dev/reference/rules) ; [Effets inutiles](https://react.dev/learn/you-might-not-need-an-effect) ; [useEffectEvent](https://react.dev/reference/react/useEffectEvent).
- [lazy](https://react.dev/reference/react/lazy) ; [Suspense](https://react.dev/reference/react/Suspense) ; [chargement différé Next.js](https://nextjs.org/docs/app/guides/lazy-loading) ; [Server et Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components).
- [useTransition](https://react.dev/reference/react/useTransition) ; [useDeferredValue](https://react.dev/reference/react/useDeferredValue) ; [useMemo](https://react.dev/reference/react/useMemo) ; [React Compiler](https://react.dev/learn/react-compiler).
- [useActionState](https://react.dev/reference/react/useActionState) ; [useOptimistic](https://react.dev/reference/react/useOptimistic) ; [Activity](https://react.dev/reference/react/Activity) ; [Rendu des listes](https://react.dev/learn/rendering-lists).
