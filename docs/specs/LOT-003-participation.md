# LOT-003 — Création de sujets et commentaires

Statut : autorisé par la demande directe du 2026-12-23 ; implémentation en cours.

## Objectif et périmètre

Mettre en œuvre R07 du [PRD](../PRD.md) : les membres connectés peuvent créer un sujet
dans une catégorie existante et commenter une discussion. Les données de l’API sont
ajoutées aux contenus de démonstration existants ; aucune écriture de recette ne part
vers la production.

Inclus : liste, détail et commentaires depuis l’API et les données de démo ; création de
sujet et commentaire réservée à une session membre ; affichage de l’auteur ; erreurs
récupérables, texte conservé et double soumission empêchée.

Exclus : pièces jointes, réponses imbriquées dans l’interface, édition/suppression,
modération, clé API, et toute mutation ou déploiement en production.

## Contrat API vérifié

Source : `https://api-blog-estm.artist-dev.com/openapi.json`, OpenAPI 3.1.0, version
0.5.1, révision `41b2ce9bd631444ccc8a9cc19fe1d1113265e9ad`.

- `GET /api/v1/topics` renvoie `{items, offset, limit}` ; `GET /api/v1/topics/{topic_id}`
  renvoie `TopicRead` (id entier, titre, corps, catégorie, auteur, dates).
- `GET /api/v1/topics/{topic_id}/comments` renvoie une liste de `CommentRead` ; l’auteur
  contient `display_name`.
- `GET /api/v1/categories` renvoie des catégories avec `id`, `code`, `name`, `color_hex`
  et `sort_order`.
- `POST /api/v1/topics` accepte exactement `title` (4–180 caractères), `body`
  (10–20 000 caractères) et `category_id` (entier positif). Succès : 201 `TopicRead`.
- `POST /api/v1/topics/{topic_id}/comments` accepte `body` (1–5 000 caractères) et
  `parent_id` facultatif (entier positif ou null). L’interface de ce lot envoie seulement
  le champ obligatoire `body`. Succès : 201 `CommentRead`.
- Les deux écritures acceptent une session Bearer ou une clé API selon OpenAPI ; le site
  utilise exclusivement la session Bearer HttpOnly existante, jamais la clé technique.
  Les refus documentés (401, 403, 422 ; 404 pour commentaire) restent visibles.
- `TopicRead` ne fournit pas de compteur de commentaires ; aucun compteur distant n’est
  inventé dans la carte de sujet.

## Décisions d’implémentation

- Pages App Router côté serveur et accès API dans `src/features/topics`; formulaires
  clients isolés et mutations via Server Actions.
- Identifiant API entier rendu sous forme de chemin `/topics/{id}` ; les slugs de démo
  restent inchangés. Catégories soumises proviennent de `GET /categories`.
- Les erreurs de lecture signalent l’indisponibilité et ne remplacent pas silencieusement
  les données distantes par des exemples. Les sujets/commentaires de démo restent
  identifiés comme tels et en lecture seule.
- Refus d’écriture : conserver la saisie et permettre une nouvelle tentative. Désactiver
  la soumission pendant la requête ; aucun retry automatique. Le contrat ne documente
  pas de clé d’idempotence, donc l’interface ne prétend pas résoudre une réponse réseau
  perdue après création côté serveur.

## Critères et preuves attendues

| Critère | Preuve |
|---|---|
| L03-01 — Sources | Tests de mapping et d’assemblage API + démo ; état visible si lecture distante échoue. |
| L03-02 — Sujet | Vérifier les champs exacts, le Bearer, la catégorie API et le rendu du sujet créé ; mocks synthétiques. |
| L03-03 — Commentaire | Vérifier `{body}` uniquement, Bearer, auteur renvoyé par l’API, états vide/erreur/succès ; mocks synthétiques. |
| L03-04 — Accès | Sans session, aucune écriture ; refus 401/403 visible et contenu préservé. |
| L03-05 — Double envoi et navigation | Bouton inactif pendant l’envoi ; pages utilisables au clavier et à 375 px. |

Validation ciblée : Vitest/Testing Library avec `fetch` simulé ; Playwright seulement pour
la navigation et le rendu. Ne jamais envoyer de POST de test à
`api-blog-estm.artist-dev.com`. Build et serveur exclus à la demande de l’utilisateur.
