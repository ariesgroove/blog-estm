# Agents et Atomic Design — vérification locale
> Surfaces : configuration, code, navigateur · Statut : ⬜ · Build : local

## Préconditions

- Dépôt front uniquement, avec données fictives.
- Dépendances installées et données de démonstration fictives.

## Scénarios

### CFG-01 — Contrats agentiques
**Action** : exécuter `npm run check:agent-config`.
**Attendu** : trois agents, onze skills, liens valides, noms et secrets contrôlés.
**Observé** : _(à remplir)_
**Verdict** : ⬜

### ARC-01 — Architecture et tokens
**Action** : exécuter `npm run check:architecture`.
**Attendu** : niveaux requis présents, tokens importés, aucune valeur visuelle arbitraire ciblée.
**Observé** : _(à remplir)_
**Verdict** : ⬜

### E2E-01 — Parcours préservé
**Action** : exécuter les E2E mobile et desktop.
**Attendu** : lien d’évitement, liste, détail et 404 restent fonctionnels.
**Observé** : _(à remplir)_
**Verdict** : ⬜

### MUST-FAIL-01 — Configuration invalide
**Action** : examiner les autotests synthétiques du checker.
**Attendu** : les exemples de secrets et noms interdits sont détectés ; les voisins lexicaux sûrs ne le sont pas.
**Observé** : _(à remplir)_
**Verdict** : ⬜
