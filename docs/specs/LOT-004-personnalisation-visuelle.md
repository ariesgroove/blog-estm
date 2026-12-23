# Spec technique — LOT-004 Personnalisation visuelle

## 1. Exigences produit

R02 : catégories identifiables par leur nom et leur couleur. R05 : navigation clavier/mobile,
focus visible et états de chargement, vide et erreur distincts. R06 : identité visuelle
cohérente, lisible et compréhensible sans dépendre de la couleur.

## 2. Périmètre

Palette bleu foncé/orange sur fond clair, navigation, cartes, formulaires, pied de page
« ESTM Dakar » et états de page. Aucun changement de parcours ou de comportement métier.
Pas de build ni de démarrage de serveur.

## 3. Décisions techniques

- Centraliser les couleurs de thème et autres décisions visuelles dans `src/styles/tokens.css`.
- Garder les couleurs de catégories dans les données métier, transmises au point coloré via
  `--category-color`, conformément au socle.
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

## 5. Limites et inconnues

La largeur de 375 px et le focus clavier n’ont pas été rejoués dans un navigateur. Les états
vides dépendent des données renvoyées ; la liste combine actuellement les sujets de démonstration
et ceux du service. Le contrôle à 320 px n’est pas inclus dans ce lot.

## 6. Validation

Périmètre autorisé par la demande utilisateur : personnalisation visuelle et corrections
strictement nécessaires aux critères ci-dessus. Aucun changement de fonctionnement n’est autorisé.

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
