# LOT-002 — Comptes et navigation authentifiée

Statut : implémentation autorisée par la demande directe de l’utilisateur du
2026-12-23. Contrat OpenAPI de production observé ; code local livré, en attente de
vérification indépendante par Bineta. L’implémentation ne réalise aucune mutation sur
l’API de production.

## 1. Exigences produit et périmètre

- Référence : [PRD](../PRD.md), notamment R04, R05 et R08.
- Parcours inclus : navigation visiteur/membre, connexion, inscription en deux étapes,
  profil du membre connecté, déconnexion.
- Routes retenues (décision réversible) : `/connexion`, `/inscription`, `/profil`.
- Les comptes gérés depuis le site restent des comptes membre. Ne jamais envoyer de rôle.
- Hors périmètre : clés personnelles/API, droits centraux, annuaire ou administration,
  import de comptes, contribution/publication et déploiement.
- Largeur de contrôle : 375 px CSS. Les pages conservent navigation clavier, lien
  d’évitement, focus visible et messages d’état accessibles.
- Pas de compte de test réel ni de donnée personnelle réelle. Tests avec réponses et
  valeurs synthétiques ; aucun POST live, publication, déploiement, push ou commit.

## 2. Contrat observé

Source donnée par l’utilisateur : réponse sans authentification de
`https://api-blog-estm.artist-dev.com/openapi.json`, OpenAPI 3.1.0, version 0.5.1,
révision `41b2ce9bd631444ccc8a9cc19fe1d1113265e9ad`. Le contrat local précédemment
documenté comme v0.4.0 est obsolète pour les opérations de comptes. Voir aussi
[l’intégration API](../api-integration.md), mise à jour sans recopier l’OpenAPI complet.
Le serveur lit uniquement `process.env.ESTM_BLOG_API_URL`; aucune URL n’est codée dans
l’application et aucune variable `NEXT_PUBLIC_*` ni clé technique n’est utilisée.

| Opération | Requête et réponse contractuelles | Traitement |
|---|---|---|
| Connexion | `POST /api/v1/auth/login`, `{email,password}` ; 200 `TokenRead` (`token_type: Bearer`, `access_token`, `expires_in`) ; 401 identifiants invalides ; 422 validation | Jeton conservé dans un cookie serveur HttpOnly, Secure en HTTPS, SameSite=Lax, Path `/`, expiration par `expires_in`. Erreur 401 générique et visible. |
| Profil | `GET /api/v1/auth/me`, Bearer du membre ; 200 `{id,email,display_name,role}` ; 401 | Appel serveur non caché (`no-store`). Jamais de profil sans réponse valide ; après 401, le rendu redirige vers une Route Handler qui purge le cookie puis retourne à l’accueil. La Route Handler ne passe pas par le layout, évitant une boucle. |
| Déconnexion | `POST /api/v1/auth/logout`, Bearer du membre ; 204 ; 401 | Sur 204 ou 401, purge du cookie HttpOnly et retour à l’accueil. Les autres erreurs restent visibles et conservent la session pour reprise. |
| Demande d’inscription | `POST /api/v1/auth/signup`, `{email}` ; 202 accepté ; 422/429/502/503 | Affiche une étape code avec formulation conditionnelle. 202 ne signifie pas qu’un compte a été créé. |
| Confirmation | `POST /api/v1/auth/signup/confirm`, `{email,code,display_name,password}` ; 201 `{role:"member"}` ; 400 code invalide ; 422/429/503 | Seul 201 avec rôle strictement égal à `member` confirme la création. Aucun rôle n’est envoyé. Code valable dix minutes selon le contrat local. |

Règles locales d’inscription : mot de passe de 12 caractères minimum, différent du nom
affiché et de l’adresse e-mail ; confirmation du mot de passe identique. Les contrôles
client améliorent le formulaire, mais les actions serveur réappliquent les règles.
Les détails d’erreur API ne sont pas rendus au visiteur.

## 3. Décisions d’architecture et de sécurité

- Les appels API et les mutations sont dans `src/features/accounts` et les Server Actions
  Next.js. Les composants client ne reçoivent ni jeton ni base API.
- La solution directe est retenue : fonctions d’accès API isolées, actions serveur,
  composants de formulaire ciblés et pages App Router. Pas de stratégie interchangeable
  ni d’abstraction générale non justifiée.
- Le cookie de session ne passe jamais dans le JSX, une réponse d’action, les logs,
  `localStorage` ou une variable publique. Les réponses privées utilisent `cache: "no-store"`.
- Mutations exposées uniquement par Server Actions Next.js ; validation d’origine native
  des Server Actions et cookie SameSite=Lax. Aucune route POST applicative distincte n’est
  créée.
- Une session absente ne déclenche aucun appel `/me`. Une réponse `/me` 401 devient l’état
  `expired` sans modifier le cookie pendant le rendu ; le layout redirige vers une Route
  Handler dédiée qui efface le cookie et retourne à l’accueil, hors du layout. Une panne
  reste un état distinct et n’est pas transformée en visiteur ni en faux profil.
- Les données du profil se limitent aux champs documentés par `/me`. La clé technique
  `ESTM_BLOG_API_KEY` n’est pas l’identité du membre et n’est jamais utilisée.
- Navigation globale : lien d’évitement vers la région principale, Accueil et commandes
  correspondant à l’état vérifié. En cas d’indisponibilité de `/me`, afficher un état
  explicite sans données privées.
- Aucun style global supplémentaire ni dépendance ajoutée ; nouveaux styles fondés sur
  les tokens existants, à l’exception d’un token de hauteur de navigation partagé.

## 4. États observables

| État | Déclencheur | Vue / action | Focus et reprise |
|---|---|---|---|
| Visiteur | Pas de cookie ou `/me` 401 | Accueil, Connexion, Inscription ; profil redirige vers connexion | Navigation clavier ; le formulaire reste disponible |
| Membre | `/me` répond 200 avec schéma valide | Accueil, Profil, Déconnexion ; profil affiche les champs autorisés | Lien d’évitement et focus natif |
| Service indisponible | Erreur réseau, configuration manquante ou réponse invalide | Message visible ; pas de données privées ni de faux succès | Réessayer plus tard/recharger |
| Connexion refusée | 401 | Message d’erreur générique | Saisie conservée et nouvelle tentative possible |
| Demande d’inscription acceptée | 202 | Étape code, sans confirmer la création | Formulaire de confirmation |
| Code refusé | 400 | Erreur de code visible | Conserver le contexte et permettre une nouvelle saisie |
| Confirmation rejetée | 422/429/503 ou rôle/réponse incorrects | Erreur explicite adaptée, sans détails internes | Corriger/réessayer selon l’état |
| Déconnexion réussie ou session expirée | 204/401 | Cookie effacé et retour à l’accueil visiteur | Reconnexion disponible |
| Déconnexion indisponible | Erreur autre que 401 | Message visible, aucun effacement silencieux | Réessayer ; session conservée |

Transitions interdites : prendre 202 pour un compte créé ; accepter une confirmation
sans 201 et `role: member` ; afficher des données protégées sans `/me` valide ; déclarer
un succès en cas de panne.

## 5. Critères d’acceptation et preuves locales

Statuts d’implémentation locaux ci-dessous : à distinguer du verdict de Bineta.

| Critère | Résultat et preuve attendue |
|---|---|
| CA-01 Navigation visiteur | Navigation Accueil/Connexion/Inscription, sans commandes membre. Vitest et Playwright sans authentification réelle. |
| CA-02 Connexion | Validation du contrat Bearer, cookies HttpOnly/Secure/SameSite et expiration ; succès, 401 visible ; aucun jeton côté client. Vitest avec fetch mocké. |
| CA-03 Inscription | 202 affiché comme demande en cours, pas comme création ; confirmation strictement 201/`member` ; règles mot de passe, 400 code et erreurs API visibles. Vitest et formulaire Testing Library mocké. |
| CA-04 Profil | Sans session, aucun appel `/me` et redirection ; 401 purge ; panne distincte ; profil seulement après `/me` valide. Vitest et test navigateur sans compte réel. |
| CA-05 Déconnexion | 204 et 401 purgent le cookie ; autres erreurs visibles. Vitest avec API simulée. |
| CA-06 Routes | Pages fonctionnelles `/connexion`, `/inscription`, `/profil`; visiteur non autorisé renvoyé vers connexion. Playwright. |
| CA-07 R05 / 375 px | Lien d’évitement, parcours clavier et vérification de largeur 375 px. Playwright. |

Les appels du front vers l’API sont couverts par des mocks synthétiques. Aucun test ne
soumet de login, signup, confirmation ou logout à la production. Aucune recette avec
compte central ou vrai code n’a été faite.

## 6. Historique de cadrage corrigé

Les mentions historiques précédentes « OpenAPI inaccessible », « blocage » et « aucun
code/délégation avant approbation » décrivaient l’état antérieur de la spécification :
contrat local v0.4.0 et échecs OpenAPI sur les adresses de développement local. Elles ne
s’appliquent plus à cette demande. L’utilisateur a explicitement fourni les opérations
et la preuve OpenAPI v0.5.1 et autorisé directement le lot. Cette autorisation n’étend
pas son périmètre et n’autorise pas les mutations live, une publication ou un déploiement.

## 7. Vérification indépendante

L’implémentation locale doit être relue et ses critères rejoués par Bineta. Elle devra
notamment examiner les frontières Server/Client, l’origine CSRF et le cookie, les
réponses d’erreur, les transitions signup 202/201, l’absence d’appel live pendant la
recette et le parcours clavier à 375 px. La vérification locale verte ne vaut pas verdict
indépendant ni recette avec un compte réel.
