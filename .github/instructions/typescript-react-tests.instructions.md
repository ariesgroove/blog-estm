---
applyTo: '**/*.{ts,tsx}'
---

# TypeScript, React et tests

- Conserver le typage strict ; éviter `any`, les assertions non justifiées et les contrats dupliqués.
- Garder les composants serveur par défaut et ajouter `use client` seulement pour une interaction navigateur réelle.
- Placer les règles métier dans le domaine ou les repositories, pas dans le rendu JSX.
- Composer l’interface selon le guide Atomic Design sans créer de wrapper uniquement pour remplir un niveau.
- Utiliser les sources de design et les données métier définies dans la spec validée.
- Préserver HTML sémantique, clavier, focus visible et contrôles mobiles définis dans la spec.
- Pour un comportement métier ou composant, utiliser Vitest et Testing Library au niveau le plus proche.
- Pour navigation, focus ou rendu navigateur, utiliser Playwright sans dupliquer artificiellement la suite.
- Exécuter le test ciblé avant les contrôles complets et rapporter tout scénario non vérifié.
- Exécuter `npm run check:architecture` après tout changement de composants ou styles.
