# Intégration et identité

## Trois responsabilités

- **Site web** — affiche l’inscription, la connexion, le compte courant et la déconnexion sur son propre domaine. Les pages utilisent les fonctions serveur de Next.js pour les opérations privées.
- **Service central ESTM** — conserve les comptes et les droits. Un compte créé depuis le site doit figurer une seule fois dans l’administration centrale. Cette liste reste réservée à l’administration.
- **Configuration du déploiement** — chaque application possède sa propre configuration serveur. Une clé technique identifie son titulaire. Elle ne représente jamais le membre connecté et ne permet pas de créer des comptes.

## Contrat observé en production — OpenAPI v0.5.1

La copie locale de cette page décrivait précédemment v0.4.0 et est obsolète pour les
comptes. Le `openapi.json` de l’environnement de production a été consulté sans
authentification : OpenAPI 3.1.0, version 0.5.1, révision
`41b2ce9bd631444ccc8a9cc19fe1d1113265e9ad`. La base d’API configurée côté serveur reste
`ESTM_BLOG_API_URL`.

| Fonction | Requête | Identité |
| --- | --- | --- |
| Catégories et sujets | GET /api/v1/categories et GET /api/v1/topics | Publique |
| Détail et discussion | GET /api/v1/topics/{topic_id} et GET /api/v1/topics/{topic_id}/comments | Publique |
| Connexion | POST /api/v1/auth/login | Identifiants du membre |
| Profil et déconnexion | GET /api/v1/auth/me et POST /api/v1/auth/logout | Session Bearer du membre |
| Publication | POST /api/v1/topics et POST /api/v1/topics/{topic_id}/comments | Session du membre pour préserver l’auteur |

Le chemin local /topics/[slug] utilise les données de démonstration. Pour les données distantes, résoudre le lien vers l’identifiant attendu par le service, y compris lors d’une ouverture directe.

## Inscription des membres — présente en v0.5.1

L’OpenAPI v0.5.1 observé décrit les deux routes d’inscription et de confirmation. Une
réponse 202 ne prouve pas qu’un compte a été créé ; seule la réponse 201 de confirmation
avec `role: "member"` confirme la création.

Les deux formulaires restent sur le site. Envoyer du JSON sans clé technique ni session privilégiée.

1. Envoyer `{"email":"membre@example.com"}` à `POST /api/v1/auth/signup`. Une réponse 202 ne confirme pas qu’un compte a été créé. Indiquer que le code sera envoyé si l’adresse est disponible. Il est valable dix minutes.
2. Recueillir le code reçu, le nom affiché et un mot de passe de 12 caractères minimum, différent du nom et de l’adresse. Envoyer les champs `email`, `code`, `display_name` et `password` à `POST /api/v1/auth/signup/confirm`. Ne pas envoyer de rôle. Seule la réponse 201 avec `{"role":"member"}` confirme la création.
3. Ouvrir la connexion sur le site avec `POST /api/v1/auth/login`. La session du membre sert à signer ses contributions. Il n’a accès ni aux clés personnelles des développeurs ni à l’annuaire administratif.
4. Traiter 400 comme un code invalide, expiré ou déjà consommé. Pour 502 ou 503, informer de l’indisponibilité de l’envoi ou de l’inscription.

Pour la recette, vérifier avec un compte fictif la connexion, la déconnexion et le refus de réutilisation du code. L’administration centrale vérifie la présence unique du membre depuis son propre espace.

## Configuration et tests

Configurer ESTM_BLOG_API_URL côté serveur. ESTM_BLOG_API_KEY est facultative et réservée aux opérations techniques prévues. Les requêtes publiques n’en ont pas besoin. Ne jamais envoyer une clé et un jeton de session ensemble. Garder les secrets hors de Git, des journaux, du JavaScript client et des variables NEXT_PUBLIC_.

Conserver le jeton du membre côté serveur et utiliser un cookie de session HttpOnly, Secure en HTTPS et SameSite adapté. Protéger les mutations contre les requêtes intersites. Invalider la session à la déconnexion et isoler les réponses privées du cache partagé.

Traiter séparément 401 (reconnexion), 403 (droits), 404 (introuvable), 422 (saisie), 429 (attente) et les indisponibilités. Pour les médias, consulter GET /api/v1/media/policy. Les limites de taille et de format ne constituent pas un service d’envoi. Prévoir les refus 413 et 415 lorsque le transfert sera disponible.
