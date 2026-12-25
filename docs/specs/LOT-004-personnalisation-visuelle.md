# Spec technique — LOT-004 Personnalisation visuelle

## 1. Exigences produit

R02 : catégories identifiables par leur nom et leur couleur. R05 : navigation clavier/mobile,
focus visible et états de chargement, vide et erreur distincts. R06 : identité visuelle
cohérente, lisible et compréhensible sans dépendre de la couleur.

## 2. Périmètre

Palette bleu foncé/orange sur fond clair, navigation, cartes, formulaires, pied de page
« ESTM Dakar » et états de page. La page d’accueil reprend aussi une hiérarchie éditoriale
inspirée du blog Princeton : premier sujet mis en avant, puis sujets en grille de cartes.
Les catégories et leurs liens existants sont conservés ; aucun nouveau filtre ni changement
de parcours ou de comportement métier n’est ajouté. La palette et l’identité ESTM restent
en place ; aucune marque ou image du site de référence n’est reprise. Faute de visuels
d’articles autorisés dans le dépôt, cette hiérarchie repose sur la typographie et la mise
en page. Pas de build ni de démarrage de serveur.

## 3. Décisions techniques

- Centraliser les couleurs de thème et autres décisions visuelles dans `src/styles/tokens.css`.
- Garder les couleurs de catégories dans les données métier, transmises au point coloré via
  `--category-color`, conformément au socle.
- Mettre en valeur le premier sujet déjà fourni par la page, sans réordonner ni filtrer les
  données ; présenter les sujets suivants en grille responsive.
- Ne pas ajouter de média d’article externe ou non autorisé.
- Conserver les composants existants ; ajouter le chargement App Router avec `loading.tsx`
  et son module CSS, sans introduire de composant client.
- Garder les dispositions adaptatives existantes pour navigation, contenu, listes et formulaires.

## 4. Critères d’acceptation

| ID | Résultat observable |
|---|---|
| V04-01 | Bleu foncé, orange et fonds clairs sont consommés comme tokens partagés. |
| V04-02 | Navigation lisible et pied de page « ESTM Dakar » présents. |
| V04-03 | Cartes, boutons et champs harmonisés ; chaque catégorie garde son nom et sa couleur. |
| V04-04 | Focus visible ; chargement, contenu vide et erreur ont des rendus distincts. |
| V04-05 | La mise en page s’adapte à 375 px sans perte d’information ni débordement. |
| V04-06 | Sur l’accueil, le premier sujet est visuellement mis en avant et les autres restent des cartes accessibles dans une grille ; ordre, contenu et liens sont inchangés. |
| V04-07 | La présentation n’ajoute ni filtre, ni marque ou image du site de référence, ni comportement métier. |

## 5. Limites et inconnues

La largeur de 375 px et le focus clavier n’ont pas été rejoués dans un navigateur. Les états
vides dépendent des données renvoyées ; la liste combine actuellement les sujets de démonstration
et ceux du service. Le contrôle à 320 px n’est pas inclus dans ce lot.

## 6. Validation

Périmètre autorisé par la demande utilisateur le 2026-12-25 : inspiration éditoriale de
l’accueil à partir du blog Princeton, avec conservation de la palette ESTM et sans reprise
de marque ou ajout de filtres. Le présent lot précise le premier sujet mis en avant et la
grille responsive, sans changement de fonctionnement. Aucun build ni serveur local n’est
autorisé dans ce lot.

## 7. Vérification indépendante

Revue locale sur le PRD, le socle, le guide Atomic Design et les fichiers du lot ; aucune
vérification indépendante par Bineta n’est revendiquée.

| Critère | Preuve et statut |
|---|---|
| V04-01 | Revu dans `tokens.css` et les modules CSS ; valeurs de thème centralisées. |
| V04-02 | Présence du menu contrasté et du pied de page revue dans les composants/layouts. |
| V04-03 | `CategoryLabel` transmet le nom ; `CategoryDot` reçoit la couleur métier. |
| V04-04 | Focus `:focus-visible`, états vide/erreur existants et nouveau `loading.tsx` revus statiquement. |
| V04-05 | Règles responsives lues ; contrôle réel à 375 px non vérifié, aucun serveur lancé. |
| V04-06 | Test `TopicList` réussi pour la mise en avant du premier sujet et la conservation de l’ordre ; grille revue statiquement. Rendu navigateur non vérifié. |
| V04-07 | Revue statique : aucune image externe, filtre supplémentaire, marque Princeton ou logique métier ajoutée. |

Vérifications exécutées : test ciblé `TopicList` (4 tests), `check:architecture`, lint des
fichiers TypeScript touchés et `typecheck` réussis. Build, serveur local et E2E non exécutés,
conformément à la limite du lot.
