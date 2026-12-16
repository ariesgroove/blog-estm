---
status: ready
feature: agent-atomic-v2
stack: Next.js 16 / React 19 / TypeScript / CSS Modules
runner: Node checks; Vitest; ESLint; TypeScript; Next build; Playwright
criticite: moyenne
---

# Stratégie de test — agents, Atomic Design et tokens

## Critères d’acceptation

- AC-01 : trois agents seulement, nommés Nafy, Haby et Bineta, avec outils et skills conformes.
- AC-02 : le workflow partagé borne les délégations et limite à deux boucles correctives.
- AC-03 : exactement dix skills substantiels ont un frontmatter valide et toutes les sections attendues.
- AC-04 : les orientations racine sont identiques et pointent vers les deux sources canoniques `.github`.
- AC-05 : l’exemple conserve liste, détail, 404 et lien d’évitement après refactor Atomic Design.
- AC-06 : les tokens CSS sont importés globalement et les styles de composants évitent les valeurs visuelles arbitraires.
- AC-07 : les checkers détectent structure invalide, noms interdits et secrets synthétiques sans faux positif de frontière.
- AC-08 : aucune donnée réelle, clé, action distante ou modification du dépôt API.

## Scénarios reliés aux risques

| ID | Niveau | Risque | Preuve attendue |
|---|---|---|---|
| CFG-01 | contrat | agent ou skill manquant | `check:agent-config` compte 3 agents et 10 skills |
| CFG-02 | négatif | ancien nom ou secret non détecté | autotests synthétiques positifs et anti-faux-positifs |
| ARC-01 | architecture | niveau Atomic absent | `check:architecture` valide les dossiers et exemples |
| TOK-01 | statique | valeur visuelle dispersée | scan CSS hors `tokens.css` |
| UT-01 | composant | composition cassée | Testing Library retrouve quatre articles et liens |
| IT-01 | intégration | repository ou détail cassé | Vitest liste/détail et build App Router |
| E2E-01 | navigateur | navigation/focus cassés | Playwright mobile et desktop |
| SEC-01 | sécurité | donnée sensible versionnable | scan des fichiers hors caches et dépendances |

## Limites

- La présence des fichiers ne prouve pas leur découverte ou activation par Copilot.
- Les sources distantes étayent les guides ; elles ne transforment pas ces artefacts en certification.
- Les couleurs des catégories sont des données métier dynamiques, pas des tokens de thème.
