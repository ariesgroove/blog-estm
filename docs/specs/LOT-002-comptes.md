# LOT-002 — Comptes et navigation authentifiée

Statut : architecture haut niveau validée le 2026-12-23 ; spécification d’implémentation
incomplète et non validée faute de contrat backend accessible. L’utilisateur a confirmé
que l’authentification utilise le backend existant du projet et qu’aucun service ou
fournisseur externe n’est autorisé. Cette validation ne constitue pas une autorisation
de développement.

## 1. Exigences produit

- Référence : [PRD v0.1](../PRD.md).
- **R08 — Comptes et administration** : le PRD prévoit des comptes étudiants, des clés
  personnelles révocables et un espace administrateur avec import des comptes. Il précise
  que les modalités d’authentification, les permissions détaillées et les quotas restent
  à valider avant la mise en œuvre. La décision de périmètre ci-dessous limite LOT-002 aux
  parcours de compte destinés aux utilisateurs ; R08 reste inchangé et les autres capacités
  nécessitent un lot futur distinct.
- **R05 — Interface** : préserver navigation au clavier, focus visible et états utiles ;
  les contrôles d’interface existants incluent une largeur de 375 px.
- Exigences communiquées par l’utilisateur : les visiteurs voient les entrées Accueil,
  Connexion et Inscription ; les personnes connectées voient Accueil, Profil et
  Déconnexion. Le lot doit permettre les parcours réels de connexion, inscription,
  consultation du profil et déconnexion, avec une navigation fonctionnelle.
- Les pages provisoires « Bientôt disponible » créées ou prévues par l’extension de
  LOT-001 sont remplacées dans LOT-002 par les pages et parcours fonctionnels de comptes.
- Résultat attendu : une personne peut suivre les parcours autorisés de compte, voir les
  commandes de navigation correspondant à son état de connexion et terminer sa session.
  Les règles métier, les contrats et les décisions techniques nécessaires restent à
  approuver avant implémentation.

## 2. Périmètre

### Inclus, sous réserve de validation de cette spec

- Afficher la navigation visiteur Accueil, Connexion, Inscription.
- Afficher, lorsque la session est authentifiée, Accueil, Profil, Déconnexion.
- Fournir une navigation réelle entre accueil, connexion, inscription et profil, et une
  action de déconnexion.
- Décrire et implémenter après approbation les parcours de connexion, inscription,
  consultation du profil et déconnexion, avec états de chargement, succès, erreur et
  accès non autorisé adaptés aux décisions approuvées.
- Remplacer les pages provisoires de LOT-001 par les pages réelles des parcours de
  connexion et d’inscription. Les chemins provisoires `/connexion` et `/inscription`
  mentionnés dans LOT-001 ne sont pas des décisions de routage pour LOT-002.
- Préserver les exigences R05 : accès clavier, focus visible, retours d’état utiles et
  contrôle responsive à 375 px.
- Utiliser uniquement des comptes et informations de test fictifs/synthétiques. Ne pas
  ajouter de données personnelles réelles, de secret, de jeton ou de clé aux sources,
  fixtures, exemples ou journaux.

### Exclus ou non définis à ce stade

- **Décision de périmètre utilisateur du 2026-12-23** : LOT-002 est limité aux parcours
  destinés aux utilisateurs pour la connexion, l’inscription, le profil et la déconnexion.
  Les clés personnelles révocables, l’espace administrateur et l’import des comptes sont
  explicitement exclus de LOT-002 et nécessitent un lot futur distinct. Cette décision ne
  modifie pas le PRD R08.
- **Frontière validée par l’utilisateur le 2026-12-23** : l’authentification relève du
  backend existant du projet ; aucun service ou fournisseur externe n’est autorisé. Cette
  décision n’identifie ni ne spécifie le contrat de ce backend.
- LOT-002 conserve les quatre parcours utilisateur : connexion, inscription, consultation
  du profil et déconnexion. Les clés personnelles/API, l’espace administrateur et l’import
  des comptes restent explicitement exclus.
- Aucun rôle, permission détaillée, quota ou règle d’accès au profil n’est décidé.
- Aucun chemin de route LOT-002 n’est décidé.
- Aucun déploiement, publication, connexion à un service ou fournisseur externe, ni
  changement de service externe n’est autorisé par cette spec.

## 3. Décisions techniques

- **Architecture haut niveau validée par l’utilisateur le 2026-12-23** : les mutations et
  appels d’authentification passent par des fonctions serveur Next.js ; les appels au
  backend existant sont effectués exclusivement côté serveur, en utilisant la base d’API
  déjà configurée. Aucun service ou fournisseur d’authentification externe n’est autorisé.
- **Identifiant de session** : ne pas le rendre accessible au JavaScript ni l’exposer dans
  le code client ; le stocker et le gérer uniquement dans un cookie HttpOnly contrôlé
  côté serveur. La valeur,
  l’expiration et les autres attributs du cookie doivent être définis d’après le contrat
  réel du backend. Ne pas supposer ni inventer les attributs, la sémantique de session ou
  de CSRF, ni d’autres détails de sécurité.
- **Contrat vérifié et indisponibilité** : `docs/api-integration.md`, l’emplacement de
  contrat mentionné, a été vérifié ; il décrit une future intégration des sujets et médias
  et ne documente aucun endpoint d’authentification. `.env.example` ne fournit qu’une
  base d’API d’exemple, pas une URL confirmée du backend en service. Aucun fichier
  OpenAPI/Swagger n’a été trouvé dans le dépôt. Les GET vers l’OpenAPI local sur
  `127.0.0.1:8000/openapi.json` et `localhost:8000/openapi.json` ont échoué à se connecter
  (HTTP 000) ; le backend local était donc indisponible lors de cette vérification.
- **Connexion, profil et déconnexion bloqués** : sans contrat backend accessible, ces
  parcours ne peuvent pas être intégrés. Ne pas inventer leurs endpoints, schémas de
  requête/réponse, erreurs, règles de session ou chemins de routes.
- **Inscription conditionnelle** : ne l’implémenter que si un OpenAPI accessible prouve
  les routes d’inscription et de confirmation d’inscription (`signup` et
  `signup/confirm`), et selon le contrat qu’il documente. En l’absence de cette preuve,
  ne pas simuler l’inscription. L’OpenAPI étant actuellement indisponible, ce parcours
  reste non implémenté et non vérifiable.
- Les règles métier, permissions, quotas, routes front, mécanismes de validation, champs
  des formulaires, récupération d’accès et données affichées dans le profil restent à
  définir après réception du contrat et validation des décisions produit correspondantes.
- Les chemins `/connexion` et `/inscription` de LOT-001 sont des hypothèses provisoires
  pour ses pages d’attente uniquement. Ils ne figent aucune route dans LOT-002.
- Le comportement de navigation doit dépendre de l’état de session établi selon le
  contrat réel et les décisions approuvées ; ne pas simuler une authentification réelle
  par un simple changement visuel d’état.
- Aucun secret ne doit être exposé au navigateur, dans une variable publique, une fixture
  ou un journal. Les détails d’accès nécessaires aux tests devront suivre les règles
  approuvées de gestion des secrets, sans être documentés ici sous forme de valeurs.

## 4. Critères d’acceptation

Les critères ci-dessous sont attendus pour une future implémentation. Leur statut est
« non vérifié » tant qu’aucune preuve n’a été recueillie après approbation du lot.

### CA-01 — Navigation visiteur

**Condition** : aucune session authentifiée n’est active.  
**Action** : ouvrir l’application et parcourir sa navigation.  
**Résultat** : les entrées Accueil, Connexion et Inscription sont visibles, nommées,
fonctionnelles et atteignables au clavier ; les commandes réservées aux personnes
connectées ne sont pas présentées comme actives.  
**Preuve attendue** : tests de rendu et de navigation, test clavier/focus et test navigateur
pour l’état visiteur.

### CA-02 — Connexion

**Condition** : un compte synthétique de test valide existe selon les règles et le contrat
backend approuvés.  
**Action** : un visiteur suit le parcours de connexion avec des données de test valides,
puis avec des données invalides.  
**Résultat** : les données valides aboutissent à une session authentifiée et à la
navigation correspondante ; les données invalides n’authentifient pas l’utilisateur et
produisent un état d’erreur récupérable selon le contrat, sans révéler de secret.  
**Preuve attendue** : tests de succès et d’échec fondés sur les endpoints, schémas,
réponses et erreurs du contrat backend réel, dans un environnement de test contrôlé ;
vérifier le passage par fonction serveur, la session gérée dans le cookie HttpOnly selon
le contrat, la navigation et les messages visibles. Aucun secret dans les preuves.

### CA-03 — Inscription

**Condition** : le parcours et ses règles sont approuvés, et un OpenAPI accessible prouve
explicitement les routes d’inscription et de confirmation (`signup` et `signup/confirm`).  
**Action** : un visiteur soumet des données synthétiques respectant ces règles, puis une
soumission rejetée.  
**Résultat** : la première soumission crée le compte selon les règles approuvées et
présente le résultat ou la prochaine étape attendue ; aucune connexion automatique n’est
présumée. La soumission rejetée explique l’erreur selon le contrat, conserve ou restitue
le contexte permis et ne crée pas de compte non autorisé. Sans preuve OpenAPI des deux
routes, le parcours ne doit pas être simulé ni implémenté.  
**Preuve attendue** : OpenAPI accessible attestant les deux routes, puis tests de
soumission acceptée et rejetée fondés sur leurs contrats et vérifiant le résultat
observable ainsi que les états du formulaire. À défaut, le critère reste bloqué et non
vérifié.

### CA-04 — Profil

**Condition** : une session authentifiée selon le contrat backend et les règles approuvées
est active.  
**Action** : ouvrir Profil.  
**Résultat** : la page présente les seules informations autorisées pour la personne
connectée ; sans session valide, aucune donnée de profil protégée n’est accessible et un
état de navigation approprié est présenté.  
**Preuve attendue** : tests avec données synthétiques fondés sur l’endpoint et le schéma
de profil du contrat backend réel, pour une session autorisée et en son absence ;
vérification de l’appel côté serveur, du cookie HttpOnly selon le contrat, de la
navigation et des états dans le navigateur.

### CA-05 — Déconnexion

**Condition** : une session authentifiée selon le contrat backend est active.  
**Action** : activer Déconnexion.  
**Résultat** : la session est terminée selon le mécanisme approuvé, la navigation visiteur
Accueil/Connexion/Inscription est restaurée, et les pages protégées ne restent pas
accessibles comme si la session était encore active.  
**Preuve attendue** : test fondé sur l’endpoint, les réponses et la sémantique de fin de
session documentés par le contrat backend réel ; vérifier l’appel côté serveur, la mise à
jour du cookie selon le contrat, l’état de navigation/session et l’accès ultérieur au
profil.

### CA-06 — Remplacement des pages provisoires

**Condition** : les pages provisoires de LOT-001 sont présentes et le lot de comptes est
approuvé.  
**Action** : suivre les entrées Connexion et Inscription.  
**Résultat** : elles ouvrent les pages fonctionnelles approuvées du parcours correspondant,
et les pages provisoires « Bientôt disponible » ne sont plus les destinations visibles
de ces entrées.  
**Preuve attendue** : test de navigation et test navigateur sur les deux parcours ; les
chemins vérifiés doivent correspondre aux routes approuvées, non aux hypothèses de
LOT-001.

### CA-07 — Clavier et largeur mobile

**Condition** : la navigation est utilisée sans souris et à un viewport de 375 px CSS.  
**Action** : parcourir les états visiteur et authentifié ainsi que les pages des parcours
de comptes.  
**Résultat** : les commandes et champs approuvés sont atteignables dans un ordre cohérent,
le focus reste visible, les états sont perceptibles et aucun débordement horizontal ne
bloque le parcours.  
**Preuve attendue** : tests navigateur clavier/focus pour les états visités et contrôle
à 375 px, avec résultats enregistrés.

## 5. Limites et inconnues

- **Décision de périmètre utilisateur du 2026-12-23** : LOT-002 couvre uniquement les
  parcours utilisateur de connexion, inscription, profil et déconnexion. Les clés
  personnelles/API révocables, l’espace administrateur et l’import des comptes de R08
  sont exclus et nécessitent un lot futur distinct ; le PRD R08 reste inchangé.
- **Blocage d’implémentation** : fournir le contrat OpenAPI/authentification accessible
  du backend existant (endpoints, schémas, réponses/erreurs et gestion de session) afin
  de compléter puis faire valider la spécification. `docs/api-integration.md` a été
  vérifié mais ne décrit que l’intégration future des sujets et médias, pas
  l’authentification. La base présente dans `.env.example` est un exemple, pas une URL
  confirmée du serveur. Aucun fichier OpenAPI/Swagger n’a été trouvé ; les GET vers les
  deux adresses OpenAPI locales ont échoué (HTTP 000), le backend local étant indisponible.
  Ne pas inventer les détails manquants.
- La frontière « backend existant, aucun service ou fournisseur externe » et l’architecture
  haut niveau (fonctions serveur Next.js, appels backend côté serveur, cookie HttpOnly
  géré côté serveur) ont été validées le 2026-12-23 ; la spécification d’implémentation
  reste incomplète. Les rôles, permissions, quotas, règles d’inscription, données de
  profil, routes et attributs de cookie restent à confirmer à partir du contrat et des
  décisions produit.
- Les pages d’attente de LOT-001 et leurs chemins provisoires seront remplacés par des
  destinations fonctionnelles selon les décisions approuvées pour LOT-002.
- Aucun code ni aucune délégation ne doit commencer avant disponibilité du contrat
  backend, puis complétion et validation de la spécification d’implémentation. La
  validation de l’architecture haut niveau ne suffit pas.
- Les parcours de test doivent employer des données fictives/synthétiques et ne prouvent
  pas à eux seuls l’autorisation d’utiliser des comptes ou services réels.
- Aucun service externe ou fournisseur externe n’est autorisé ; pas de déploiement,
  publication, push, modification de service ni ajout de secrets autorisé par le présent
  document.
- Retour arrière : retirer les pages et comportements du lot de comptes sans modifier le
  périmètre historique validé de consultation de LOT-001.

## 6. Validation

- **Valideur** : utilisateur.
- **Validation enregistrée le 2026-12-23** : utiliser le backend existant sans service ni
  fournisseur externe ; les mutations et appels d’authentification passent par des
  fonctions serveur Next.js, les appels backend sont côté serveur, et l’identifiant de
  session est géré uniquement dans un cookie HttpOnly contrôlé côté serveur. Ses attributs,
  sa valeur et son expiration dépendent du contrat réel du backend.
- **Statut du lot** : l’architecture haut niveau est validée ; la spécification
  d’implémentation demeure incomplète et non validée, faute de contrat backend accessible.
  Aucun code ni aucune délégation n’est autorisé avant sa disponibilité et la validation
  de la spec complétée.
  La décision de périmètre utilisateur du 2026-12-23 est également consignée à la
  section 2.
- **Périmètre autorisé actuellement** : rédaction de cette spec uniquement. Le présent
  document n’autorise ni implémentation, ni délégation, ni action externe.
- La validation de la frontière ne valide pas les détails d’implémentation ni les critères
  du lot ; complétion de la spec et validation des décisions produit et techniques requises
  restent nécessaires avant tout démarrage du développement.

## 7. Vérification indépendante

Aucune vérification d’implémentation n’a été réalisée : tous les critères ci-dessous
restent non vérifiés. Vérifications documentaires : `docs/api-integration.md` a été
consulté et ne contient pas de contrat d’authentification ; `.env.example` ne fournit
qu’une base d’API d’exemple, non confirmée comme serveur disponible ; aucun OpenAPI/Swagger
n’a été trouvé dans le dépôt ; les GET sur
`http://127.0.0.1:8000/openapi.json` et `http://localhost:8000/openapi.json` ont échoué
à se connecter (HTTP 000). Le backend local était indisponible. Ces constats ne prouvent
pas l’absence de contrat dans une source backend non accessible. Les preuves de la
section 4 restent des attentes, pas des résultats observés.

| Critère | Statut | Preuve et limite |
|---|---|---|
| CA-01 | Non vérifié | Aucun parcours visiteur ni test de navigation n’a été exécuté pour LOT-002. |
| CA-02 | Non vérifié | Aucun parcours n’a été implémenté ou testé ; contrat et endpoints d’authentification indisponibles. L’OpenAPI local n’a pas répondu (HTTP 000). |
| CA-03 | Non vérifié (bloqué) | Aucun OpenAPI accessible ne prouve les deux routes d’inscription et de confirmation ; parcours non implémenté, non simulé et non vérifiable. |
| CA-04 | Non vérifié | Aucun profil ni contrôle d’accès n’a été implémenté ou testé ; endpoint et contrat de profil indisponibles. |
| CA-05 | Non vérifié | Aucun parcours de déconnexion n’a été implémenté ou testé ; endpoint et sémantique de session indisponibles. |
| CA-06 | Non vérifié | Le remplacement des pages provisoires n’a pas été vérifié dans un navigateur. |
| CA-07 | Non vérifié | Aucun contrôle clavier, focus ou viewport à 375 px n’a été exécuté pour LOT-002. |

La rédaction de ce document ne valide ni le périmètre ni les critères, et ne constitue
pas une preuve de fonctionnement ou de sécurité d’un parcours de compte.
