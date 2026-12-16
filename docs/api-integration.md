# Contrat d'intégration attendu

Le front utilise aujourd'hui un repository de démonstration. L'adapter API remplacera cette source sans modifier le composant exemple.

## Frontière de sécurité

- `ESTM_BLOG_API_KEY` reste côté serveur ; ne jamais créer de variante `NEXT_PUBLIC_`.
- Les tailles et formats d'upload viennent de l'OpenAPI du back-end, pas de constantes dupliquées.
- Une source vidéo peut durer 60 secondes au maximum.
- L'extrait publié est sélectionné par l'utilisateur et limité à 30 secondes.
- États média prévus : `pending`, `ready`, `failed`.
- Les erreurs `401`, `403`, `413`, `415`, `422` et `429` doivent recevoir un message explicite.

## Travail étudiant prévu

1. Implémenter l'adapter HTTP conforme à `TopicRepository`.
2. Ajouter la création de sujet et de commentaire.
3. Ajouter le sélecteur d'extrait vidéo sans exposer la clé d'API.
4. Remplacer les styles neutres par une direction argumentée et accessible.
