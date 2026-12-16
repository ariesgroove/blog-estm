# PRD — Blog pédagogique de l’ESTM

Statut : v0.1, socle existant et périmètre prévu distingués. Ce document centralise les règles du produit pour le front et l’API. Un lot futur reste soumis à validation.

## Objectif et public

Donner aux étudiants un forum pédagogique pour partager des sujets, ressources et projets, et pour apprendre à construire un produit React relié à une API réelle. Les étudiants et les enseignants sont les utilisateurs visés ; les fonctions d’administration restent séparées.

## Socle existant, vérifié en local

- **R01 — Consulter.** Lister et ouvrir des sujets, voir leur catégorie et leurs commentaires, et signaler un sujet introuvable. Le front utilise des données simulées ; ne pas présenter l’intégration front–API comme faite.
- **R02 — Classer.** Huit catégories fixes : Actualités ESTM, Vie étudiante, Technologie, Management & entrepreneuriat, Projets étudiants, Carrières & stages, Événements, Ressources & conseils. Les décisions de couleur restent fixes comme valeurs métier ; voir la spec front.
- **R03 — Démontrer sans données personnelles.** Utiliser seulement Arona comme identité fictive et quatre sujets fictifs. N’introduire aucun compte étudiant réel, secret ni clé en exemple, fixture ou journal.
- **R04 — Autoriser.** Dans le socle API, lecture publique, écriture protégée par clé et droits serveur. Cette règle du socle ne constitue pas une décision de rendre publiques les futures données étudiantes.
- **R05 — Interface.** La navigation au clavier, le focus et les états utiles restent utilisables ; conserver le contrôle à 375 px et ajouter les contrôles WCAG ciblés de la spec.
- **R06 — Direction visuelle.** La direction finale n’est pas choisie. Présenter des options uniquement pour une décision visuelle, faire choisir et consigner le choix humain ; ne jamais appliquer automatiquement un style.

## Lots à cadrer, non livrés par cette documentation

- **R07 — Publication et échanges.** Les étudiants doivent pouvoir rédiger un sujet et participer aux commentaires/réponses ; préciser dans la spec chaque parcours, permission, validation et erreur.
- **R08 — Comptes et administration.** Prévoir des comptes étudiants, des clés personnelles révocables et un espace administrateur avec import des comptes. Modalités d’authentification, permissions détaillées et quotas à valider avant mise en œuvre.
- **R09 — Médias.** Prévoir images et vidéos courtes. Politique déjà documentée : source vidéo d’au plus 60 secondes, extrait d’au plus 30 secondes. Le téléversement, le traitement et le parcours UI ne sont pas livrés.
- **R10 — Intégration.** Brancher le front sur l’API derrière la frontière d’accès aux données, dans un lot distinct. Ne pas exposer de clé au navigateur.

## Arbitrages et preuves

Chaque spec cite ses identifiants R01–R10, décrit le périmètre, les décisions techniques et les critères observables. Si le PRD et la spec se contredisent, corriger les documents après arbitrage avant de coder. Aucun accès réel, publication ou déploiement n’est autorisé par le seul PRD.
