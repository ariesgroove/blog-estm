# Orientation du dépôt

Sources canoniques : [règles projet](.github/copilot-instructions.md) · [workflow partagé](.github/agent-workflow.md).

Produit : [PRD](docs/PRD.md) · technique : [spec du socle](docs/specs/SOCLE.md) · [modèle de lot](docs/specs/MODELE.md).
Le PRD décrit les parcours attendus. La spec précise les changements du lot. Si un document manque, Nafy aide à le rédiger.
| Besoin | Référence |
|---|---|
| Porte d’entrée et cadrage | [Nafy](.github/agents/nafy.agent.md) |
| Architecture, design et développement | [Haby](.github/agents/haby.agent.md) |
| Vérification sceptique | [Bineta](.github/agents/bineta.agent.md) |
| Pratiques réutilisables | [11 skills projet](.github/skills) |
| Choix React fondés sur la documentation | [Pratique React senior](.github/skills/appliquer-react-en-senior/SKILL.md) |
| Atomic Design et tokens | [guide de composition](docs/atomic-design.md) |
| TypeScript, React et tests | [instruction ciblée](.github/instructions/typescript-react-tests.instructions.md) |

- Commencer avec Nafy pour cadrer une demande et coordonner Haby et Bineta.
- Préserver le périmètre et les contraintes du PRD et de la spec validée.
- Ne jamais ajouter de donnée réelle, secret ou clé ; toute variable `NEXT_PUBLIC_` est publique.
- Vérifier : `npm run check:agent-config`, `npm run check:architecture`, lint, typage, tests, build et E2E.
- Le projet peut être déployé sur la plateforme choisie. Suivre le [guide de mise en ligne](README.md#mise-en-ligne) et vérifier le résultat sur le domaine cible.
- [Comptes et intégration](docs/api-integration.md) — distinguer la session du membre, les paramètres du site et les droits de l’administration centrale.
