# Orientation du dépôt

Sources canoniques : [règles projet](.github/copilot-instructions.md) · [workflow partagé](.github/agent-workflow.md).

Produit : [PRD](docs/PRD.md) · technique : [spec du socle](docs/specs/SOCLE.md) · [modèle de lot](docs/specs/MODELE.md).
Pas de modification produit sans PRD exploitable et spec de lot validée. Si un document manque, Nafy aide à le rédiger.
| Besoin | Référence |
|---|---|
| Porte d’entrée et cadrage | [Nafy](.github/agents/nafy.agent.md) |
| Architecture, design et développement | [Haby](.github/agents/haby.agent.md) |
| Vérification sceptique | [Bineta](.github/agents/bineta.agent.md) |
| Pratiques réutilisables | [11 skills projet](.github/skills) |
| Choix React fondés sur la documentation | [Pratique React senior](.github/skills/appliquer-react-en-senior/SKILL.md) |
| Atomic Design et tokens | [guide pédagogique](docs/atomic-design.md) |
| TypeScript, React et tests | [instruction ciblée](.github/instructions/typescript-react-tests.instructions.md) |

- Sélectionner idéalement Nafy pour toute interaction ; aucune interception universelle n’est garantie.
- Préserver le périmètre et les contraintes du PRD et de la spec validée.
- Ne jamais ajouter de donnée réelle, secret ou clé ; toute variable `NEXT_PUBLIC_` est publique.
- Vérifier : `npm run check:agent-config`, `npm run check:architecture`, lint, typage, tests, build et E2E.
- Aucun élargissement de périmètre, commit, remote, push, publication ou déploiement implicite.
- Agents et skills restent expérimentaux et non qualifiés en session réelle.
