# ESTM Blog Frontend

Template pédagogique Next.js du blog officiel de l'École supérieure de technologie et de management.

## Premier lot

- huit catégories fixes avec couleurs métier ;
- compte fictif Arona et quatre sujets sans commentaires seedés ;
- un exemple Atomic Design minimal, de `CategoryDot` à la page App Router ;
- repository de démonstration remplaçable par un adapter API ;
- liste, détail et état introuvable ;
- contrat média 60 s source / 30 s publié ;
- artefacts agentiques expérimentaux Nafy, Haby et Bineta sous `.github`, sans qualification de leur activation réelle.

## Commandes

```bash
npm install
npm run dev
npm run check:agent-config
npm run check:architecture
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

Copier `.env.example` vers `.env.local` seulement lors de l'intégration. Ne jamais commiter `.env.local` ni préfixer une clé avec `NEXT_PUBLIC_`.

## Architecture pédagogique

- `src/domain` : contrats stables ;
- `src/data` : données fictives ;
- `src/features/topics` : repository de sujets ;
- `src/components` : atoms, molecules, organisms et templates pédagogiques ;
- `src/styles/tokens.css` : source de vérité des décisions visuelles réutilisables ;
- `src/app` : routes Next.js ;
- `tests/e2e` : parcours fonctionnels navigateur ;
- `.github` : source de vérité, agents, skills et instructions ciblées expérimentales ;
- `.artist/test-strategies` et `test-playbooks` : stratégie et campagne de preuve.

Dans ce petit socle, « fonctionnel » désigne le même niveau que « E2E » : un
parcours dans un vrai navigateur. Il n'existe donc pas une seconde suite factice
qui dupliquerait Playwright. Les tests d'intégration restent dans Vitest.

Les cinq niveaux Atomic Design sont un modèle mental, pas une pipeline ni une obligation de
créer tous les niveaux. Voir [`docs/atomic-design.md`](docs/atomic-design.md).
