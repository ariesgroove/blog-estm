# React au-delà des bases

> Support de projection ESTM. Une notion par diapositive. Les deux premières lignes de chaque fiche peuvent être reprises telles quelles ; garder le piège en note orale si la diapositive est trop dense.

## Fil rouge du cours
Nous utilisons le blog ESTM : lire les sujets, filtrer la liste, ouvrir un éditeur et publier un commentaire. L’objectif est de savoir **quand** employer une technique, pas de mémoriser une liste de Hooks.

## Lazy loading

**C’est quoi ?** Charger le code d’un composant au moment où il devient utile.
**À quoi ça sert ?** La liste du blog s’affiche tout de suite ; l’éditeur riche attend le clic sur « Écrire ».
**À éviter :** Ne pas retarder le titre ou l’action principale : ils servent dès l’ouverture.

## Suspense

**C’est quoi ?** Montrer une interface d’attente locale pendant qu’une partie compatible n’est pas prête.
**À quoi ça sert ?** Un indicateur remplace l’éditeur pendant son chargement, sans masquer toute la page.
**À éviter :** Ce mécanisme ne détecte pas les requêtes démarrées dans un effet React.

## Composants serveur et client

**C’est quoi ?** Séparer le rendu et les données côté serveur de ce qui a besoin du navigateur.
**À quoi ça sert ?** La page compose la liste des sujets côté serveur ; le bouton interactif et le formulaire peuvent être côté client.
**À éviter :** C’est une capacité de React utilisée par l’App Router de Next.js. Aucun secret ne doit arriver dans le navigateur.

## État dérivé

**C’est quoi ?** Calculer une information à partir des données que l’on possède déjà.
**À quoi ça sert ?** Le nombre de résultats vient de la liste filtrée ; on ne l’enregistre pas une deuxième fois.
**À éviter :** Ne pas ajouter un état et un effet pour maintenir deux copies de la même information.

## Effet et nettoyage

**C’est quoi ?** Relier le composant à quelque chose qui vit hors de React, puis défaire cette liaison.
**À quoi ça sert ?** Si un module écoute un événement externe, il arrête de l’écouter lorsqu’il est retiré.
**À éviter :** Un clic sur « Publier » se traite dans l’action correspondante, pas dans un effet déclenché après le rendu.

## Clés stables

**C’est quoi ?** Aider React à reconnaître le même élément quand la liste change.
**À quoi ça sert ?** Après un tri, le brouillon reste avec le bon sujet si la clé est l’identifiant du sujet.
**À éviter :** La position dans la liste ne représente pas son identité.

## Composition et Hooks personnalisés

**C’est quoi ?** Assembler les petites interfaces et partager la logique quand elle est réellement réutilisée.
**À quoi ça sert ?** Une même boîte d’erreur peut apparaître dans plusieurs formulaires sans copier son affichage ; un Hook peut partager une logique de navigateur, sans partager automatiquement l’état.
**À éviter :** Éviter de créer un Hook ou une couche supplémentaire pour du code qui n’a qu’un usage simple.

## Context et réducteur

**C’est quoi ?** Le Context transmet une valeur à des descendants éloignés ; le réducteur rassemble des règles de transition d’état.
**À quoi ça sert ?** Un thème commun peut passer par Context. Un formulaire à plusieurs étapes peut regrouper ses transitions dans un réducteur.
**À éviter :** Ne pas déplacer tous les états locaux vers un contexte global.

## Transitions et valeur différée

**C’est quoi ?** Laisser les interactions urgentes rester réactives pendant un rendu moins prioritaire.
**À quoi ça sert ?** La saisie de recherche reste immédiate pendant que des résultats volumineux se rafraîchissent.
**À éviter :** Ce n’est pas un minuteur : le nombre d’appels réseau ne diminue pas automatiquement.

## Mémoïsation et React Compiler

**C’est quoi ?** Éviter un calcul ou un rendu redondant quand on a identifié un coût réel.
**À quoi ça sert ?** Profiler indique qu’un tri coûte cher ; mesurer d’abord, puis vérifier si une optimisation aide réellement.
**À éviter :** Le Compiler n’est pas présumé actif ; ajouter useMemo partout peut rendre le code plus compliqué sans gain.

## Action de formulaire et interface optimiste

**C’est quoi ?** Suivre le résultat d’une action et, éventuellement, afficher un résultat provisoire avant la réponse.
**À quoi ça sert ?** Afficher un commentaire comme « envoi en cours », puis le confirmer ou signaler l’échec.
**À éviter :** Le serveur garde le dernier mot. L’interface ne doit pas laisser croire qu’un commentaire refusé est enregistré.

## Activity et état conservé

**C’est quoi ?** Avec une version compatible, masquer une zone sans perdre son état lorsqu’on la réaffiche.
**À quoi ça sert ?** En changeant d’onglet, l’étudiant retrouve le brouillon qu’il n’a pas encore envoyé.
**À éviter :** Ne pas utiliser ce mécanisme si l’on veut justement réinitialiser la zone ; vérifier sa disponibilité dans le projet.

## Patron Adaptateur

**C’est quoi ?** Convertir un format provenant d’une autre couche en un format stable pour l’interface.
**À quoi ça sert ?** L’API renomme un champ ; l’adaptateur traduit la réponse, sans obliger chaque composant à changer.
**À éviter :** Ne pas ajouter une couche si les formats sont déjà identiques et restent stables.

## Mini-démo facultative : charger l’éditeur au clic

Dans un composant client, la déclaration de `lazy` se fait en dehors du composant. L’éditeur n’est rendu que si l’utilisateur l’ouvre.

```tsx
const Editor = lazy(() => import("./Editor"));
// Dans le composant, lorsque open passe à true :
{open && <Suspense fallback={<p>Chargement…</p>}><Editor /></Suspense>}
```

À projeter surtout : ouvrir la liste, constater qu’elle est utilisable, cliquer sur « Écrire », puis observer le chargement de l’éditeur.

## Pour préparer les diapositives
Organiser en trois blocs : **état et composition**, **rendu et performance**, puis **actions et communication avec l’API**. Ne pas présenter les API récentes comme obligatoires : vérifier la version du projet et choisir uniquement les notions utiles à l’exercice.

## Sources
- [Documentation React : apprendre](https://react.dev/learn) et [API](https://react.dev/reference/react).
- [React lazy](https://react.dev/reference/react/lazy) et [Suspense](https://react.dev/reference/react/Suspense).
- [Next.js : Server et Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components).
- [React 19.2](https://react.dev/blog/2025/10/01/react-19-2), notamment Activity et useEffectEvent.
