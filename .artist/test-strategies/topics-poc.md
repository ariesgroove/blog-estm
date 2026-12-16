---
status: ready
feature: topics-poc
stack: Next.js 16 / React 19 / TypeScript
runner: Vitest + Testing Library; Next.js build; ESLint
criticite: moyenne
---

# Strategie de test - POC sujets ESTM

## Criteres d'acceptation

- AC-01 : les huit categories metier sont presentes, uniques et ordonnees.
- AC-02 : Arona porte entre trois et cinq sujets fictifs sans donnees reelles.
- AC-03 : la liste et le detail d'un sujet sont accessibles au clavier et lisibles a 375 px.
- AC-04 : un slug inconnu produit un etat introuvable explicite.
- AC-05 : aucune cle, aucun secret et aucune variable serveur ne passent au client.
- AC-06 : le contrat media distingue source video de 60 s maximum et extrait final de 30 s.

## Scenarios relies aux risques

| ID | Niveau | Risque ou critere | Preuve attendue |
|---|---|---|---|
| UT-01 | unitaire | AC-01, derive des categories | huit slugs et couleurs uniques |
| UT-02 | unitaire | AC-02, fixture incoherente | quatre sujets attribues a Arona |
| IT-01 | integration | AC-03, donnees non rendues | cartes avec titres, categorie et lien |
| IT-02 | integration | AC-04, navigation invalide | repository retourne `undefined` |
| CT-01 | contrat | AC-06, durees contradictoires | constantes 60 s / 30 s distinctes |
| E2E-01 | E2E | AC-03, rendu navigateur | liste puis detail sur build frais |
| SEC-01 | securite | AC-05, fuite de secret | scan des fichiers suivis et bundle |
| A11Y-01 | accessibilite | AC-03 | landmarks, titres, liens nommes, focus visible |

## Couverture des 12 categories

1. Unitaire : UT-01, UT-02.
2. Integration composant : IT-01, IT-02.
3. Contrat : CT-01.
4. E2E : E2E-01, premier passage executant puis verification independante.
5. Securite : SEC-01.
6. Performance : build uniquement ; charge reseau N/A sans API reelle.
7. Accessibilite : A11Y-01 et revue navigateur.
8. Responsive/plateforme : 375 px puis desktop dans le playbook.
9. Cas negatifs : slug inconnu et liste vide.
10. Donnees/prive : fixtures fictives, aucun identifiant etudiant.
11. Observabilite : N/A, aucun appel distant dans ce lot.
12. Regression/build : lint, typecheck, tests et build de production.

## Limites

- La creation persistante, l'authentification et l'upload media restent des contrats, pas des faux succes.
- La campagne navigateur independante appartient a une validation distincte.

## Preuves executees

- RED : `npm test` a execute les memes tests avant implementation ; 3 echecs cibles
  (0/8 categories, 0/4 sujets, aucun article rendu).
- GREEN : `npm test` — 3 fichiers et 6 tests reussis.
- Integration navigateur : `npm run test:e2e` — 4 parcours reussis sur Chrome
  mobile et desktop ; ici, test fonctionnel et E2E designent la meme couche.
- Qualite : `npm run lint`, `npm run typecheck` et `npm run build` reussis.
- Revue finale independante : a realiser par une personne ou une session distincte.
