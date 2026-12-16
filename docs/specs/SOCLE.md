# Spec technique — Socle front React / Next.js

Statut : référence du socle existant, ne vaut pas validation d’un nouveau lot. Exigences : [PRD](../PRD.md).

La base locale couvre la consultation R01–R03 avec des données fictives et les conventions R05–R06. Les comptes R04 et R08, les contributions R07, les médias R09 et les données distantes R10 restent à raccorder.

## Architecture

- Pages et routes restent dans [`src/app`](../../src/app) ; contrats dans [`src/domain`](../../src/domain) ; données dans [`src/data`](../../src/data) ; accès aux données dans [`src/features`](../../src/features).
- Les composants suivent le modèle mental documenté dans le [guide Atomic Design](../atomic-design.md) : atoms, molecules, organisms, templates, puis pages App Router.
- Les décisions visuelles réutilisables viennent de [`tokens.css`](../../src/styles/tokens.css). Les couleurs de catégories restent des données métier dynamiques.
- Pour une décision visuelle seulement, consulter les [options de styles observées](../design-style-options.md),
  demander et consigner le choix humain ; ne jamais appliquer automatiquement un style.
- Garder les composants serveur par défaut ; introduire un composant client seulement pour un état ou une interaction navigateur réelle.

## Sécurité, interface et tests

- Ne jamais écrire de donnée personnelle réelle, secret, jeton, mot de passe ou clé d’API.
- Garder les clés côté serveur ; toute variable `NEXT_PUBLIC_` est publique. Ne rien journaliser de sensible.
- Préserver HTML sémantique, clavier, focus visible, contrastes lisibles, états utiles et fonctionnement à 375 px.
- Tester au niveau le plus proche : Vitest et Testing Library pour unité/intégration, Playwright pour le navigateur.
- Exécuter `npm run check:agent-config`, `npm run check:architecture`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` et `npm run test:e2e` avant restitution.

## Critères et références

- R01 : liste, détail, état commentaires vide et page introuvable. Conserver le contrat média documenté sans activer de téléversement.
- R02 : les valeurs et couleurs des catégories correspondent à [demo-content.ts](../../src/data/demo-content.ts).
- R03 : vérifier quatre sujets de démo et l’absence de données réelles ou d’information sensible.
- R05 : parcourir au clavier ; vérifier focus visible, erreurs textuelles et rendu à 375 px. À 320 pixels CSS, contrôler la redistribution lorsqu’elle s’applique.
- R06 : ne jamais appliquer automatiquement un style ; une décision visuelle seulement appelle un choix humain.
- R10 : voir le [contrat d’intégration front/API](../api-integration.md), sans annoncer un raccordement non réalisé.
