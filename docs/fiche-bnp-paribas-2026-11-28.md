# Fiche BNP Paribas du 28 novembre 2026

La fiche est prête dans le projet. Son adresse canonique après déploiement est [codeparrainage.co/parrainage-bnp-paribas](https://codeparrainage.co/parrainage-bnp-paribas).

| Élément | Texte pendant la campagne |
| --- | --- |
| H1 | Parrainage BNP Paribas : jusqu’à 160 € pour le filleul |
| Titre de l’onglet | Parrainage BNP Paribas : jusqu’à 160 € \| Lien 2026 · CodeParrainage |
| Méta-description | Lien de parrainage BNP Paribas : jusqu’à 160 € pour le filleul, 80 € pour le parrain, sous conditions. Offre affichée jusqu’au 3 décembre 2026. |

## Ce que les sources établissent

La [capture originale](../public/images/banques/parrainage_bnp/bnp_parrainage.jpeg) du compte du parrain, observée le 28 novembre, annonce jusqu’à 160 € pour le filleul et 80 € pour le parrain après validation. Elle vise un premier compte avec carte Visa et Esprit Libre Référence, et affiche le 3 décembre 2026 comme date limite. Les paliers et délais de versement propres à cette invitation restent à confirmer.

Le règlement public consulté le 28 novembre indique le 4 janvier 2027 à 15 h. La fiche attribue cette date à la campagne publique. Les critères généraux d’ouverture en ligne sont identifiés comme tels. [Règlement du parrainage](https://mabanque.bnpparibas/fr/ma-banque-et-moi/parrainage/reglement-parrainage) · [Critères d’ouverture en ligne](https://mabanque.bnpparibas/fr/devenir-client-bnp-paribas/conditions-eligibilite).

La requête HTTP de contrôle a atteint le parcours filleul sur le domaine de BNP Paribas avec une réponse 200. Chrome automatisé a reçu une réponse 403. Le contrôle établit la destination du lien. L’attribution d’une prime relève de la banque.

## Fichiers de la livraison

| Fichiers | Rôle |
| --- | --- |
| `src/app/parrainage-bnp-paribas/page.tsx`, `src/app/parrainage-bnp-paribas/proof.module.css` | Nouvelle route rendue côté serveur, métadonnées et présentation de la capture. |
| `src/content/offers/bnp-paribas.ts`, `src/content/offers/bnp-paribas.md` | Invitation, dates, montants, sources, FAQ et guide de souscription. |
| `public/images/bnp-paribas-parrainage-novembre-2026.webp` | Version publiée et agrandissable de la capture fournie, 820 × 1 600 pixels. |
| `src/content/offers/index.ts`, `src/app/[slug]/page.tsx` | Inscription au catalogue et attribution de l’URL à la route BNP. |
| `src/components/OfferArticle.tsx`, `src/components/OfferResidenceNote.tsx`, `src/components/ReferralCodeBox.tsx` | Réutilisation de la fiche, du bloc géographique et du bouton pour le cas bancaire. |
| `src/lib/offers.ts`, `src/lib/schemas.ts` | Échéance calculée à la date de Paris et prise en charge d’une offre bancaire sans minimum de transfert. |
| `scripts/check-discovery.mjs` | Vérification des liens internes vers les images agrandissables. |
| `tests/bnp.test.ts`, `tests/browser/bnp.spec.ts` | Tests locaux des statuts, du rendu serveur, de l’invitation et de la confidentialité. Le dépôt ignore actuellement le dossier `tests/` dans Git. |
| `docs/fiche-bnp-paribas-2026-11-28.md` | Présent rapport. |

## Vérification

TypeScript, ESLint et la compilation de production ont réussi. Les 9 tests unitaires et les 12 tests navigateur ont réussi. La fiche, la FAQ et le bouton sont accessibles sans JavaScript. Le test a contrôlé le bouton au clavier et dans des fenêtres de 320, 375 et 1 440 pixels de large. L’audit de découverte a validé 15 pages canoniques, 9 liens dans `llms.txt` et 19 chemins internes.

Le contrôle a vérifié l’absence des valeurs personnelles du lien dans l’en-tête HTML, les données structurées, le sitemap et `llms.txt`. Lors du premier passage, un diagnostic Playwright a affiché l’URL dans la sortie locale. Le test corrigé vérifie désormais la position du bouton sans afficher sa destination. La dernière exécution a remplacé le rapport d’échec local.

## Vérification à refaire au plus tard le 3 décembre 2026

Rouvrir l’invitation et comparer l’offre affichée dans le compte du parrain avec le règlement présenté au filleul. Vérifier les dates, les primes, les produits exigés et les éventuels paliers. Pour prolonger la campagne, actualiser les données, la capture datée et les sources à partir de cette vérification.

À défaut de nouvelle campagne documentée, la fiche passe en archive le 4 décembre à minuit, heure de Paris. L’URL reste consultable avec un lien d’invitation au libellé neutre. Le titre, la description, la FAQ et les consignes reflètent alors la fin de la campagne.
