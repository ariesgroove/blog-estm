# Intégration et identité

## Trois responsabilités

- **Site web** — affiche l’inscription, la connexion, le compte courant et la déconnexion sur son propre domaine. Les pages utilisent les fonctions serveur de Next.js pour les opérations privées.
- **Service central ESTM** — conserve les comptes et les droits. Un compte créé depuis le site doit figurer une seule fois dans l’administration centrale. Cette liste reste réservée à l’administration.
- **Configuration du déploiement** — chaque application possède sa propre configuration serveur. Une clé technique identifie son titulaire. Elle ne représente jamais le membre connecté et ne permet pas de créer des comptes.

## Contrat disponible en v0.4.0

Adresse de base de production : https://api-blog-estm.artist-dev.com

| Fonction | Requête | Identité |
| --- | --- | --- |
| Catégories et sujets | GET /api/v1/categories et GET /api/v1/topics | Publique |
| Détail et discussion | GET /api/v1/topics/{topic_id} et GET /api/v1/topics/{topic_id}/comments | Publique |
| Connexion | POST /api/v1/auth/login | Identifiants du membre |
| Profil et déconnexion | GET /api/v1/auth/me et POST /api/v1/auth/logout | Session Bearer du membre |
| Publication | POST /api/v1/topics et POST /api/v1/topics/{topic_id}/comments | Session du membre pour préserver l’auteur |

Le chemin local /topics/[slug] utilise les données de démonstration. Pour les données distantes, résoudre le lien vers l’identifiant attendu par le service, y compris lors d’une ouverture directe.

## Inscription à raccorder

Le contrat actuel prévoit la création administrative et la définition du mot de passe par invitation. Il ne fournit pas d’opération d’inscription publique. Le parcours R08 dépend donc d’une évolution du service central. Ne pas détourner les routes d’administration, embarquer de compte privilégié ou simuler la création dans une base locale.

À réception du contrat, vérifier avec un compte synthétique la création depuis le site, sa présence unique dans la liste centrale, le traitement d’une deuxième tentative et la reconnexion. Vérifier que deux membres distincts signent leurs propres contributions. En attendant, utiliser des comptes existants et ne pas afficher d’inscription fonctionnelle fictive.

## Configuration et tests

Configurer ESTM_BLOG_API_URL côté serveur. ESTM_BLOG_API_KEY est facultative et réservée aux opérations techniques prévues. Les requêtes publiques n’en ont pas besoin. Ne jamais envoyer une clé et un jeton de session ensemble. Garder les secrets hors de Git, des journaux, du JavaScript client et des variables NEXT_PUBLIC_.

Conserver le jeton du membre côté serveur et utiliser un cookie de session HttpOnly, Secure en HTTPS et SameSite adapté. Protéger les mutations contre les requêtes intersites. Invalider la session à la déconnexion et isoler les réponses privées du cache partagé.

Traiter séparément 401 (reconnexion), 403 (droits), 404 (introuvable), 422 (saisie), 429 (attente) et les indisponibilités. Pour les médias, consulter GET /api/v1/media/policy. Les limites de taille et de format ne constituent pas un service d’envoi. Prévoir les refus 413 et 415 lorsque le transfert sera disponible.
