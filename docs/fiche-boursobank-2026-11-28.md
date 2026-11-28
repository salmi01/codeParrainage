# Livraison de la fiche BoursoBank

La fiche française est disponible en local sous `/parrainage-boursobank`. La canonique est `https://codeparrainage.co/parrainage-boursobank`. La même page couvre Boursorama Banque, l’ancien nom de BoursoBank. Aucun déploiement n’a été effectué.

## Offre documentée le 28 novembre 2026

Le lien personnel fourni ouvre le parcours filleul sur `www.boursobank.com/landing/parrainage` (HTTP 200). Ce parcours et la page publique de la banque affichent la même campagne, du 24 novembre 2026 à 14 h au **1er décembre 2026 à 14 h**, heure de Paris. Le test s’est arrêté avant toute inscription. Le propriétaire a confirmé disposer des autorisations pour le partage de son invitation sur le site et la reproduction des deux captures. L’interface utilise l’URL exacte, sans paramètre ajouté. Aucun code distinct n’a été fourni.

| Étape pour le filleul | Prime annoncée |
| --- | --- |
| Première ouverture effective d’un compte individuel | 60 € |
| Premier versement de 1 à 49 €, de 50 à 299 €, ou d’au moins 300 € | Respectivement 10 €, 40 € ou 80 € |
| Paiement ou retrait sur chacun des intervalles J1–30, J31–60 et J61–90 | Respectivement 20 €, 30 € et 30 € |
| Première mobilité EasyMove sous 30 jours, avec transmission des coordonnées pour une opération récurrente admissible | 80 € |
| Plafond conditionnel | 220 € hors mobilité et 300 € avec EasyMove |

La fiche mentionne la possibilité d’une récompense pour le parrain sans en donner le montant. Les délais de paiement, les modalités du mandat EasyMove, les exclusions de comptes et les conditions de reprise des primes sont attribués à la banque.

**Sources consultées.** [Règlement public BoursoBank](https://www.boursobank.com/bon-plan/parrainage-boursobank), parcours personnel du filleul, [éligibilité au parrainage](https://www.boursobank.com/aide-en-ligne/bons-plans-parrainage/parrainage/question/qui-puis-je-parrainer-74249004), [justificatifs et situation fiscale](https://www.boursobank.com/aide-en-ligne/prospects/ouverture-de-compte/question/comment-ouvrir-mon-compte-et-quels-sont-les-justificatifs-a-transmettre-20797856), [conditions générales](https://www.boursorama.com/content/pdf/conditions-generales/conditions-generales.pdf) et captures fournies. La version lue directement sur le site de la banque et dans l’invitation le 28 novembre remplace la version plus ancienne du règlement encore présente dans l’index de recherche.

## Contrôles effectués

- `npm run typecheck`, `npm run lint`, `npm run build` et validation du catalogue réussis.
- `npm test` a validé 11 tests. `npm run test:browser` en a validé 13, dont les tests existants des autres fiches.
- Le contrôle navigateur a vérifié le rendu sans JavaScript en HTTP 200, les montants du tableau, le lien au clavier, l’accès aux deux images, la FAQ, les métadonnées et l’absence de débordement horizontal à 320, 390 et 1 440 px. À 320 × 700 px, le bouton d’invitation est entièrement visible dans le premier écran.
- L’audit de découverte a validé 16 pages canoniques, 10 liens dans `llms.txt` et 22 chemins internes. Les tests contrôlent la présence unique de l’URL dans le sitemap et `llms.txt` ainsi que la réponse 404 de la variante Boursorama.
- Avec l’horloge de test positionnée autour de l’échéance, le serveur de production local a rendu l’offre active à 13 h 59 min 59 s et la fiche archivée à 14 h. Les contrôles couvrent le titre, le H1, le bouton, la FAQ, les données structurées, les listes et les index. Un changement de campagne demande une nouvelle vérification auprès de la banque.

## Fichiers créés et modifiés

| Fichiers | Objet |
| --- | --- |
| `src/app/parrainage-boursobank/page.tsx`, `src/app/parrainage-boursobank/page.module.css` | Nouvelle route, tableaux accessibles, preuves visuelles, métadonnées et mise en page mobile. |
| `src/content/offers/boursobank.ts`, `src/content/offers/boursobank.md` | Invitation, barème, dates, sources, questions et parcours. |
| `public/images/boursobank/offre-filleul.webp`, `public/images/boursobank/conditions-extrait.webp` | Captures optimisées, agrandissables. Les originaux fournis sont conservés dans `public/images/banques/boursorama/`. |
| `src/content/offers/index.ts`, `src/app/[slug]/page.tsx` | Intégration au catalogue et routage vers la fiche dédiée. |
| `src/lib/schemas.ts`, `src/lib/offers.ts` | Prise en charge d’une échéance horodatée. |
| `src/app/page.tsx`, `src/app/banques/page.tsx`, `src/app/pays/page.tsx`, `src/app/recherche/page.tsx` | Calcul à la requête pour refléter le statut de campagne à l’heure prévue. |
| `src/app/sitemap.ts`, `src/app/llms.txt/route.ts` | Mise à jour des index à l’échéance. |
| `tests/boursobank.test.ts`, `tests/browser/boursobank.spec.ts` | Régressions unitaires et navigateur. Comme les autres tests locaux du projet, ces fichiers se trouvent dans le dossier `tests/` ignoré par Git. |
| `docs/fiche-boursobank-2026-11-28.md` | Rapport de livraison. |
