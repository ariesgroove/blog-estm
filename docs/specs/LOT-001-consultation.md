# LOT-001 — Consultation locale des sujets

Statut : périmètre initial validé par l’utilisateur le 2026-12-16 (« vas-y »). La
navigation primaire et ses pages provisoires ci-dessous sont une extension en brouillon,
datée du 2026-12-23 ; elles doivent être validées avant toute implémentation. La
validation historique ne couvre pas cette extension.

## 1. Exigences produit

- Référence : [PRD v0.1](../PRD.md).
- **R01 — Consulter** : lister et ouvrir des sujets, voir leur catégorie et leurs
  commentaires, et signaler un sujet introuvable.
- **R03 — Démontrer sans données personnelles** : utiliser quatre sujets fictifs et
  Arona comme seule identité de démonstration ; n’ajouter aucun compte réel, secret ou
  clé.
- **R05 — Interface** : préserver la navigation au clavier, le focus visible et les
  états utiles ; vérifier l’affichage à 375 px.
- Résultat attendu : les utilisateurs peuvent parcourir la liste locale des quatre sujets,
  consulter leurs détails et commentaires, et revenir à la liste ou comprendre qu’un
  sujet demandé n’existe pas. Cette formulation correspond au périmètre historique
  validé le 2026-12-16. L’extension en brouillon ajoute une navigation primaire avec
  les libellés Accueil, Connexion et Inscription, sans retirer le titre, les catégories
  ni les sujets récents de l’accueil.

## 2. Périmètre

### Inclus

- Afficher exactement les quatre sujets définis dans `src/data/demo-content.ts`.
- Fournir un lien vers le détail de chaque sujet ; afficher titre, catégorie, contenu,
  auteur fictif et état des commentaires.
- Afficher un message explicite lorsqu’aucun commentaire n’est disponible.
- Afficher un état « Sujet introuvable » et un lien de retour pour une URL inconnue.
- Garder Arona comme seule identité fictive associée aux sujets.
- Préserver l’accès au contenu au clavier, le focus visible, et l’absence de débordement
  horizontal bloquant à 375 px.
- Corriger le typage du layout avec un type local `children: ReactNode`, sans dépendre
  de `LayoutProps`.
- Pour que le contrôle local des secrets fonctionne avec un `.env` ignoré par Git,
  exclure les fichiers `.env` locaux de son parcours tout en conservant `.env.example`.
  Ne jamais lire, copier ou afficher les valeurs de ces fichiers.
- Maintenir ou ajouter des tests ciblés pour ces comportements.
- **Extension en brouillon** : ajouter à l’accueil une navigation primaire sémantique
  portant les libellés Accueil, Connexion et Inscription, tout en conservant le titre,
  les catégories et les sujets récents déjà présents. Accueil mène à l’accueil.
  Avant LOT-002, Connexion et Inscription mènent chacune à une page provisoire
  affichant « Bientôt disponible » et un lien de retour à l’accueil. Les chemins
  `/connexion` et `/inscription` sont uniquement des hypothèses provisoires de routes,
  pas des décisions de routage validées.

### Exclus

- Aucune API réelle ni intégration front–API.
- Aucun compte, authentification, autorisation, administration ou import de comptes.
- Aucune création, modification, suppression ou publication de sujet ou commentaire.
- Aucun média, téléversement ou traitement d’image ou vidéo.
- Aucun formulaire, authentification ni comportement de compte n’est inclus dans
  LOT-001. Les pages provisoires « Bientôt disponible » de l’extension ne sont pas des
  pages fonctionnelles de connexion ou d’inscription ; les parcours et comportements
  réels de compte sont réservés à LOT-002.
- La navigation authentifiée Accueil, Profil, Déconnexion est réservée à LOT-002.
- Aucun changement de direction visuelle ni de règles métier sur les catégories.
- Aucune donnée personnelle réelle, aucun secret, jeton ou clé dans le code, les tests,
  les exemples ou les journaux.
- Aucun commit, push, publication, déploiement ou changement de service externe.

### Fichiers et surfaces concernés

- Consultation : `src/app/`, `src/components/`, `src/domain/`, `src/data/` et
  `src/features/topics/`, seulement si nécessaire au parcours.
- Typage : `src/app/layout.tsx`.
- Vérification de configuration : `scripts/check-agent-config.mjs`, limitée à l’exclusion
  des fichiers d’environnement locaux.
- Tests : `src/**/*.test.ts`, `src/**/*.test.tsx` et `tests/e2e/topics.spec.ts`.
- Configuration E2E : `playwright.config.ts`, pour exécuter les tests contre un serveur
  démarré par la suite plutôt que réutiliser un serveur inconnu.

## 3. Décisions techniques

- Utiliser les fixtures et le repository local existants ; aucune requête réseau ni
  nouvelle dépendance n’est nécessaire.
- Garder les pages et composants serveur par défaut. N’introduire aucun état client sans
  besoin d’interaction navigateur.
- Conserver les liens natifs de navigation et l’élément HTML sémantique existant.
- Pour l’extension en brouillon, séparer la navigation primaire de la navigation des
  catégories et préserver les contenus existants de l’accueil. La destination provisoire
  de Connexion et Inscription est une page « Bientôt disponible » avec lien vers
  l’accueil ; `/connexion` et `/inscription` sont des hypothèses de routes uniquement.
  La navigation authentifiée Accueil, Profil, Déconnexion appartient à LOT-002.
- Employer un type React local pour les propriétés du layout (`children: ReactNode`).
- Pour les tests navigateur, isoler le serveur lancé par Playwright (`reuseExistingServer:
  false`) afin de ne pas confondre une autre instance Next.js avec le code testé.
- Ne pas ajouter de patron logiciel : la solution directe satisfait le parcours.

## 4. Critères d’acceptation

### CA-01 — Liste

**Condition** : les fixtures locales sont chargées.  
**Action** : ouvrir la page d’accueil.  
**Résultat** : exactement quatre sujets sont présentés sous forme d’articles, chacun avec
un lien nommé permettant d’ouvrir son détail.  
**Preuve attendue** : test de rendu et test Playwright sur la liste.

### CA-02 — Détails

**Condition** : l’un des quatre sujets connus est sélectionné.  
**Action** : ouvrir son lien depuis la liste ou accéder à sa route.  
**Résultat** : le détail correspondant affiche son titre, sa catégorie et son contenu ;
un lien permet de revenir à la liste.  
**Preuve attendue** : test Playwright couvrant les quatre sujets, avec assertions sur le
titre, la catégorie, le contenu et le retour.

### CA-03 — Sujet inconnu

**Condition** : le slug demandé n’existe pas dans le repository local.  
**Action** : ouvrir la route de ce slug.  
**Résultat** : la page « Sujet introuvable » et un lien de retour à la liste s’affichent,
sans fausse fiche de sujet.  
**Preuve attendue** : test de route et test Playwright.

### CA-04 — Commentaires vides

**Condition** : le sujet n’a aucun commentaire de démonstration.  
**Action** : ouvrir son détail.  
**Résultat** : le titre « Commentaires » et un message explicite d’absence de commentaires
s’affichent ; aucun commentaire inventé n’est présenté.  
**Preuve attendue** : test de rendu du détail ou test Playwright.

### CA-05 — Données de démonstration

**Condition** : le contenu de démonstration est chargé.  
**Action** : parcourir la liste et les routes de détail.  
**Résultat** : les quatre sujets convenus sont disponibles, sans ajout de sujets réels ou
hors fixture.  
**Preuve attendue** : test des fixtures et test Playwright ouvrant chaque détail.

### CA-06 — Identité fictive

**Condition** : un auteur est affiché dans les données de démonstration.  
**Action** : examiner les fixtures et les vues sujet.  
**Résultat** : seule l’identité fictive Arona est associée aux sujets ; aucune identité
réelle n’est introduite.  
**Preuve attendue** : test des fixtures, revue des vues et recherche ciblée dans le diff.

### CA-07 — Largeur mobile

**Condition** : le viewport mesure 375 px CSS.  
**Action** : ouvrir la liste, chacun des détails et la route introuvable.  
**Résultat** : le contenu essentiel reste accessible et `document.documentElement.scrollWidth`
ne dépasse pas 375 px.  
**Preuve attendue** : test Playwright à largeur fixée.

### CA-08 — Clavier et focus

**Condition** : la navigation est effectuée sans souris.  
**Action** : atteindre le lien d’évitement, la cible de contenu, les quatre liens de sujet
et le lien de retour du détail.  
**Résultat** : chaque élément est atteignable dans un ordre cohérent et présente un focus
visible ; aucun piège clavier n’est créé.  
**Preuve attendue** : test Playwright de focus et vérification de l’indicateur de focus.

### CA-09 — Typage du layout

**Condition** : le projet est vérifié avec TypeScript.  
**Action** : exécuter `npm run typecheck`.  
**Résultat** : le layout utilise un type local valide pour `children`, sans référence à
`LayoutProps`, et la vérification passe.  
**Preuve attendue** : résultat de `npm run typecheck`.

### CA-10 — Données et secrets

**Condition** : le code, les fixtures, tests et journaux du lot sont examinés.  
**Action** : vérifier les identités, secrets, clés et accès réseau ajoutés.  
**Résultat** : aucun compte réel, secret ou clé n’est ajouté ; le lot ne contacte aucune
API réelle ; le contrôle de configuration ignore les fichiers `.env` locaux sans
divulguer leur contenu et continue de vérifier `.env.example`.  
**Preuve attendue** : revue du diff, résultat de `npm run check:agent-config` et recherche
ciblée dans les fichiers suivis, sans lecture des valeurs `.env`.

### CA-11 — Navigation primaire et contenu conservé (extension en brouillon)

**Condition** : l’accueil affiche son titre, ses catégories et ses sujets récents.  
**Action** : examiner la navigation primaire au rendu, la parcourir au clavier et ouvrir
la page à 375 px CSS.  
**Résultat** : une navigation primaire sémantique et accessible expose les libellés
Accueil, Connexion et Inscription, distinctement des catégories ; le titre, les catégories
et les sujets récents restent présents. Accueil mène à l’accueil ; Connexion mène à une
page provisoire intitulée « Bientôt disponible » avec un lien de retour à l’accueil ;
Inscription mène à sa propre page provisoire portant le même libellé et lien de retour.
Les chemins `/connexion` et `/inscription` restent des hypothèses provisoires de routes,
non des décisions validées. Aucun formulaire ou comportement de compte n’est présent.
Les commandes de navigation sont atteignables au clavier avec un focus visible, et
l’accueil ne déborde pas horizontalement à 375 px. La navigation authentifiée Accueil,
Profil, Déconnexion est réservée à LOT-002.  
**Preuve attendue** : tests de rendu et Playwright pour la navigation, les deux pages
provisoires, leur lien de retour et la conservation du contenu ; vérification Playwright
au clavier et du focus, et Playwright à 375 px.

## 5. Limites et inconnues

- Les quatre sujets de démonstration existants sont conservés ; leur contenu précis ne
  constitue pas une décision éditoriale permanente.
- Les données restent locales et ne démontrent ni la disponibilité ni les permissions
  d’une future API.
- La vérification navigateur couvre les projets Playwright mobile et desktop configurés ;
  elle ne remplace pas un audit complet WCAG ou un test sur tous les navigateurs.
- L’état existant a été comparé à la demande et au code consulté dans
  `src/components/templates/blog-index-template/blog-index-template.tsx` et les
  composants concernés. Le HTML référencé est un export ; l’apparence de la capture
  n’a pas pu être vérifiée visuellement dans le lecteur texte. Cette comparaison source
  ne constitue donc pas une preuve de rendu navigateur.
- L’extension de navigation et des pages provisoires est un brouillon non validé ;
  aucune implémentation ne doit commencer avant validation de la spec. Les chemins
  `/connexion` et `/inscription` sont des hypothèses uniquement et peuvent être remplacés.
- Retour arrière : retirer les modifications de consultation et de vérification propres
  au lot, sans toucher aux exigences R07–R10.

## 6. Validation

- **Valideur** : utilisateur.
- **Date de validation du périmètre initial** : 2026-12-16, accord « vas-y ».
- **Extension en brouillon** : navigation primaire, pages « Bientôt disponible » et
  chemins provisoires ajoutés à la spec le 2026-12-23 ; ils ne sont pas validés et
  doivent l’être avant implémentation.
- **Périmètre validé** : consultation locale, correctif de typage du layout et preuves
  associées, uniquement pour le lot historique ; aucun développement API, compte ou média.
- La présente révision documente séparément l’extension non validée ; elle n’autorise
  aucune implémentation de navigation, action externe ni extension tacite du périmètre.

## 7. Vérification indépendante

La revue indépendante finale a conclu « prêt pour revue locale », avec des critères
partiellement démontrés. Les statuts ci-dessous distinguent la preuve observée de ce qui
reste à compléter ; ils ne signifient pas que chaque preuve attendue à la section 4 est
complète.

| Critère | Statut observé | Preuve et limite |
|---|---|---|
| CA-01 | Réussi | E2E : quatre articles et quatre liens de sujet atteignables. |
| CA-02 | Partiel | Un détail est ouvert et son titre vérifié ; les quatre détails, leur catégorie et leur contenu ne sont pas tous couverts par assertion E2E. |
| CA-03 | Réussi | E2E : état introuvable et lien de retour visibles. |
| CA-04 | Réussi | E2E : titre et message d’absence de commentaires vérifiés. |
| CA-05 | Partiel | Les fixtures contiennent quatre sujets et les quatre liens sont parcourus ; les quatre détails ne sont pas tous ouverts par le test. |
| CA-06 | Réussi, portée limitée | Fixtures associées à Arona ; cette revue n’est pas un audit exhaustif de fichiers ignorés ou externes. |
| CA-07 | Réussi | E2E à 375 px pour liste, détail testé et route introuvable, sans débordement horizontal. |
| CA-08 | Partiel | Le lien d’évitement, la cible, les quatre liens et le lien retour reçoivent le focus ; l’indicateur visible et l’absence générale de piège ne sont pas entièrement prouvés. |
| CA-09 | Réussi | `npm run typecheck` passe ; le layout emploie `ReactNode` localement. |
| CA-10 | Réussi dans le périmètre examiné | Checker et revue ciblée réussis ; le contenu des fichiers `.env` n’a pas été lu ni audité. |
| CA-11 | Non vérifié — extension en brouillon | Aucune preuve de rendu, Playwright, navigation clavier, pages provisoires ou vérification à 375 px. Le HTML référencé est un export ; l’apparence de la capture ne pouvait pas être vérifiée visuellement dans le lecteur texte. La comparaison de l’état initial s’appuie sur la demande et le code consulté. |

Contrôles exécutés lors de la qualification indépendante :

```text
npm run check:agent-config  — réussi
npm run check:architecture  — réussi
npm run lint                — réussi
npm run typecheck           — réussi
npm run test                — réussi, 3 fichiers et 7 tests
npm run build               — réussi
npm run test:e2e -- --workers=1 — réussi, 10 tests
git diff --check            — réussi pour les fichiers suivis
```

Le fichier de spec était non suivi lors de cette vérification ; `git diff --check` ne
constituait donc pas une preuve de formatage de ce fichier. Les vérifications locales ne
prouvent pas la découverte ou l’activation effective des profils agent dans une session
Copilot réelle. Les améliorations de preuve recommandées sont de tester les quatre détails
en navigateur et d’asserter explicitement la visibilité du focus.
