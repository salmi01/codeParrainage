# Audit d’indexation de CodeParrainage.co

**7 décembre 2026 · France, heure de Paris.** L’état initial provient de requêtes sur le domaine public et d’un build local du commit `fefc00b`, avec un arbre Git initialement propre. L’état corrigé correspond au serveur de production local. Le domaine public a uniquement été consulté. Les mesures post-déploiement restent à réaliser.

## Diagnostic

**P0 · Blocage technique constaté.** Le 7 décembre, les pages publiques BoursoBank et BNP Paribas répondaient en 200 avec leur propre canonique, mais portaient `noindex, follow` et manquaient au sitemap. La catégorie Banques présentait le même comportement. Dans le code initial, le dépassement de la date de fin rendait l’offre inactive et son indexabilité dépendait de ce statut. La dernière exploration signalée en novembre précédait les deux échéances. Ce mécanisme explique le blocage observé en décembre. La cause du constat de novembre reste inconnue.

**P1 · Défauts éditoriaux constatés.** Le titre Taptap Send associait directement le code à 5 € alors que la preuve personnelle datait d’octobre. Le guide Maroc développait plusieurs fois les mêmes critères de sélection et rapprochait offres France et éligibilité Maroc. La catégorie consacrait l’essentiel de sa page aux cartes d’offres. La fiche BNP proposait encore un bouton vers une ancienne invitation. La méthode décrivait peu la sélection commerciale et le traitement concret de preuves qui divergent.

**Hypothèses à confirmer.** La proximité avec les pages du même éditeur, la répétition de questions et la faible utilité supplémentaire de certaines pages peuvent peser sur la sélection d’une URL. Le crawl ne montre aucune pénalité, ne permet pas d’attribuer une décision à un algorithme donné et ne démontre pas que les pages témoins Ria et Sendwave figurent dans Google. Les dates GSC reprises ci-dessous sont celles de dernière exploration rapportées par l’éditeur.

**Exclusions normales.** Un sitemap est un document de découverte. Le fichier llms.txt est un sommaire texte. Aucun des deux n’a besoin d’apparaître dans les résultats de recherche. La politique de confidentialité a une fonction d’information. Son absence éventuelle des résultats n’appelle pas de réécriture commerciale. [Rapport d’indexation Google](https://support.google.com/webmasters/answer/7440203) · [Exploration et indexation](https://developers.google.com/search/help/crawling-index-faq).

## Relevés techniques par URL

| Page | Exploration GSC (nov.) | Robots avant → après | Sitemap avant → après | lastmod avant → après | Pages entrantes | Profondeur en clics |
|---|---|---|---|---|---:|---:|
| `/guides/envoyer-argent-maroc` | 29 | index | oui | 2026-11-29 → 2026-12-07 | 8 | 1 |
| `/code-parrainage-taptap-send` | 29 | index | oui | 2026-11-22 → 2026-12-07 | 6 → 4 | 1 → 2 |
| `/parrainage-boursobank` | 29 | noindex → index | non → oui | — → 2026-12-07 | 2 → 4 | 2 → 1 |
| `/parrainage-bnp-paribas` | 28 | noindex → index | non → oui | — → 2026-12-07 | 2 → 5 | 2 → 1 |
| `/code-parrainage-ace-money-transfer` | 28 | index | oui | 2026-11-23 → 2026-12-07 | 5 → 7 | 1 |
| `/transfert-argent` | 23 | index | oui | — | 19 | 1 |
| `/methode` | 23 | index | oui | — | 19 | 1 |
| `/confidentialite` | 23 | index | oui | — | 19 | 1 |
| `/code-parrainage-ria` | témoin | index | oui | 2026-11-22 | 8 → 6 | 1 |
| `/code-parrainage-sendwave` | témoin | index | oui | 2026-11-22 | 7 → 5 | 1 |

| Page | H1 avant → après | Title avant → après (suffixe commun « · CodeParrainage » omis) | Texte principal sans JS avant → après (caractères) | JSON-LD |
|---|---|---|---:|---|
| `/guides/envoyer-argent-maroc` | Comment envoyer de l’argent au Maroc ? Comparatif des applications → Envoyer de l’argent au Maroc depuis la France | Envoyer de l’argent au Maroc : comparatif et codes promo → Envoyer de l’argent au Maroc : frais, taux et modes de réception | 20124 → 10749 | BreadcrumbList, Article |
| `/code-parrainage-taptap-send` | Code parrainage Taptap Send : SALAHEDD1933 et bonus de 5 € → Code parrainage Taptap Send et utilisation du crédit | Code parrainage Taptap Send SALAHEDD1933 : bonus 5 € → Code parrainage Taptap Send : saisie, solde et expiration | 5709 → 5692 | BreadcrumbList, Article |
| `/parrainage-boursobank` | Parrainage BoursoBank (Boursorama) : campagne terminée → Parrainage BoursoBank (Boursorama Banque) | Parrainage BoursoBank (Boursorama) : campagne terminée → Parrainage BoursoBank : versement, carte et prime EasyMove | 4710 → 6568 | BreadcrumbList, WebPage, Article |
| `/parrainage-bnp-paribas` | Parrainage BNP Paribas : campagne terminée → Parrainage BNP Paribas pour un premier compte avec carte Visa | Parrainage BNP Paribas : campagne terminée → Parrainage BNP Paribas : conditions de carte et de mobilité | 3502 → 5037 | BreadcrumbList, Article |
| `/code-parrainage-ace-money-transfer` | Code parrainage ACE Money Transfer : 10 € avec le code 4262293 | Code parrainage ACE Money Transfer 4262293 : 10 € de bonus → Code parrainage ACE Money Transfer 4262293 et crédits ACE Wallet | 6111 → 5824 | BreadcrumbList, Article |
| `/transfert-argent` | Parrainage et transfert d’argent → Applications et offres de parrainage pour les transferts d’argent | Parrainage et transfert d’argent → Applications et offres de parrainage pour les transferts d’argent | 1122 → 2845 | BreadcrumbList |
| `/methode` | Notre méthode de vérification | Notre méthode de vérification | 1243 → 2413 | BreadcrumbList |
| `/confidentialite` | Confidentialité | Confidentialité | 933 → 1195 | BreadcrumbList |
| `/code-parrainage-ria` | Code de parrainage Ria : 20 € pour le filleul | Code parrainage Ria : 20 € de bonus filleul | 4914 → 4970 | BreadcrumbList, Article |
| `/code-parrainage-sendwave` | Code de parrainage Sendwave : 20 € avec I4H9G | Code parrainage Sendwave I4H9G : bonus de 20 € | 6143 → 6199 | BreadcrumbList, Article |

| Ressource | Exploration GSC | HTTP / MIME avant → après | Contenu et contrôle |
|---|---|---|---|
| `/sitemap.xml` | 26/11 | 200 / application/xml | 14 → 17 URL canoniques. XML analysé avec son espace de noms officiel. |
| `/llms.txt` | 26/11 | 200 / text/plain; charset=utf-8 | 11 → 17 liens internes. Texte UTF-8 contrôlé sans jeton personnel. |

Les chemins HTML testés ont reçu une réponse directe en français, un seul H1 et une canonique HTML absolue sur `https://codeparrainage.co` suivie du chemin indiqué. Les colonnes de maillage comptent les pages distinctes comportant un lien HTML vers la cible, hors auto-lien, parmi les 20 chemins visités. Elles incluent menu et pied de page. La profondeur est le plus court chemin depuis l’accueil, sans filtre ni interaction. Le contrôle compare une navigation sans JavaScript au DOM avec hydratation. Le nombre de caractères est une mesure de présence de texte, sans valeur de classement.

En production, HTTP redirige en **308** vers HTTPS sur le même chemin. Le slash final de la catégorie redirige en **308** vers sa forme canonique. La variante avec `?utm_source=audit` répond en **200** avec la canonique sans paramètre. Une URL inventée renvoie **404**. Le sous-domaine `www` n’a pas été résolu lors du test. Aucun lien interne ne dépend de cet hôte. La configuration fixe `metadataBase` au domaine de production. Les variables facultatives de vérification Google et Bing servent aux balises de propriété. Aucune URL de preview ni configuration privée Vercel n’a été fournie. Vérifier la protection des previews dans le projet d’hébergement.

Le fichier robots.txt du domaine autorise les chemins publics pour `*` et déclare le sitemap canonique. Les requêtes avec les trois User-Agents Googlebot, bingbot et OAI-SearchBot ont reçu le guide en HTML et sa feuille de style en HTTP 200. Elles testent le traitement de ces requêtes. Seuls les journaux et l’inspection permettent d’étudier les passages réels. Les choix relatifs à GPTBot sont conservés. [Robots OpenAI](https://developers.openai.com/api/docs/bots) · [Diagnostic Google](https://developers.google.com/search/help/debug).

## Recherche d’intention et bilan éditorial

Recherches en français le 7 décembre 2026, centrées sur la France pour les banques et sur l’origine du transfert pour les applications. Le moteur de recherche utilisé ne fournit ni géolocalisation Google France certifiée, ni volumes, ni positions Google reproductibles. Les concurrents ont servi à comparer les réponses proposées. Les montants publiés proviennent des fournisseurs et des preuves personnelles datées.

### /guides/envoyer-argent-maroc

**Intention.** Choisir comment envoyer des euros depuis la France et recevoir des MAD sur un compte, en espèces ou dans un portefeuille. AuFinal compare les MAD après frais et marge de change, Koridor explique la marge, Démarches Étrangers regroupe les solutions par usage. BonusFoundry rassemble davantage de fournisseurs et d’origines dans son tableau international. Le guide français initial reprenait le parcours « applications, codes, frais, FAQ » et répétait des réponses déjà données dans les deux tableaux. [AuFinal](https://www.aufinal.com/fr/envoyer-argent-france-vers-maroc/) · [Koridor](https://koridor.app/fr/france-to-morocco/) · [Démarches Étrangers](https://demarchesetrangers.fr/blog/envoyer-argent-maroc) · [BonusFoundry, guide Maroc](https://bonusfoundry.com/guides/best-money-transfer-apps-to-morocco).

**Après.** Le lecteur peut partir d’une facture de 1 500 MAD ou d’un budget de 200 €. Le premier exemple confronte le besoin au plafond Orange Money documenté par Taptap Send. Le second montre comment des frais ajoutés au budget changent la comparaison. Deux devis fictifs à budget identique donnent 2 068,50 et 2 064 MAD. Aucun tarif réel simultané n’a été relevé. Le parcours explique le choix du guichet, la disponibilité, les justificatifs et les étapes en cas d’erreur. Les codes viennent du registre et restent distincts de la disponibilité d’un mode de réception. La FAQ Maroc de Sendwave confirme le retrait en MAD et le délai de sept jours. [Ria France–Maroc](https://www.riamoneytransfer.com/fr-fr/send-money-to-morocco/) · [Sendwave France–Maroc](https://www.sendwave.com/fr/countries/morocco/fr) · [Taptap Send, modes et plafonds](https://support.taptapsend.com/fr/receiving-countries/how-can-i-send-money-to-morocco) · [ACE, destination Maroc](https://acemoneytransfer.com/fr/Morocco/Send-Money-to-Morocco).

### /code-parrainage-taptap-send

**Intention.** Trouver le code et surtout le bon écran avant le premier envoi, puis comprendre pourquoi un crédit reste inutilisé. Parrainova propose plusieurs invitations et ParrainPop renvoie au montant affiché dans l’application. BonusFoundry documente le même code et l’observation du 3 octobre. Neuf questions sur la fiche française répétaient en partie le tableau, le code et les instructions. [Parrainova](https://parrainova.fr/parrainage/taptap-send) · [ParrainPop](https://parrainpop.fr/parrainage/taptap-send) · [BonusFoundry, preuve personnelle](https://bonusfoundry.com/providers/taptap-send/referral-code).

**Après.** La fiche conserve SALAHEDD1933, date l’observation des 5 € et explique la différence entre le champ de parrainage sur l’écran du montant et le code de campagne sur la confirmation. Elle décrit le QR, le solde utilisé en totalité, les transferts vers portefeuille, le recrédit après un échec et les 90 jours à compter de l’attribution. Le montant actuel et le seuil du trajet personnel restent à confirmer dans l’application. Le propriétaire a confirmé le droit de diffusion. La fiche présente le code à titre documentaire, sans bouton de conversion vers une offre personnelle non revérifiée. [Aide sur les codes et le solde](https://support.taptapsend.com/fr/bonus-and-referrals/how-do-referral-codes-and-promo-codes-work) · [Règlement Taptap Send](https://www.taptapsend.com/fr/referrals-terms/referral-v4/referrals-fr4).

### /parrainage-boursobank

**Intention.** Identifier ce qui déclenche chaque prime filleul, le maximum sans mobilité et le bon barème pour son dossier. Les actualités de Parrainage-BoursoBank distinguent les périodes promotionnelles. ParrainageTracker conserve des relevés historiques. Le résultat MonGaston cite un autre barème daté de novembre. Le règlement et le parcours personnel ouvert en lecture seule montraient tous deux les dates du 4 au 8 décembre et le plafond de 300 €. Aucune fiche BoursoBank correspondante identifiée dans le dépôt BonusFoundry consulté. [Chronologie des campagnes](https://parrainage-boursobank.fr/actualites/) · [ParrainageTracker](https://parrainagetracker.fr/boursobank/historique) · [MonGaston](https://www.mongaston.fr/offres/parrainage/banque/boursobank) · [Règlement BoursoBank](https://www.boursobank.com/bon-plan/parrainage-boursobank).

**Après.** Le lien exact aboutit à la page filleul officielle en HTTP 200. La fiche indique l’échéance du **8 décembre à 14 h**, les paliers du dépôt, les trois fenêtres carte et les délais de versement. Un premier dépôt de 150 € avec toutes les opérations carte donne un exemple de **180 €** hors mobilité. Le maximum sans EasyMove est de 220 €. Les deux JPEG originaux et les deux WebP de la fiche ont été contrôlés visuellement. Ils montrent les montants du filleul, sans rémunération chiffrée du parrain. Les images gardent leur date du 28 novembre. [Conditions officielles](https://www.boursobank.com/bon-plan/parrainage-boursobank) · [Éligibilité du filleul](https://www.boursobank.com/aide-en-ligne/bons-plans-parrainage/parrainage/question/qui-puis-je-parrainer-74249004).

### /parrainage-bnp-paribas

**Intention.** Comprendre l’invitation, la part liée à la carte et le délai de mobilité. MonGaston signale que le montant personnel dépend de l’application. Bancissima détaille les composantes du plafond. BonusFoundry conserve une campagne terminée en octobre. La page française initiale présentait encore le lien de novembre comme accessible après son échéance du 3 décembre. Le lien historique répond en HTTP 200, sans échéance identifiable dans l’HTML reçu. [MonGaston](https://www.mongaston.fr/offres/parrainage/banque/bnp-paribas) · [Bancissima](https://www.bancissima.fr/parrainage/bnp-paribas/) · [BonusFoundry, campagne antérieure](https://bonusfoundry.com/fr/banques/bnp-paribas/parrainage).

**Après.** Les **deux écrans Mes Comptes communiqués par le propriétaire le 7 décembre** confirment l’offre personnelle jusqu’au **4 janvier 2027 à 15 h**. Le texte rapproche cette preuve du règlement public. La prime de 80 € liée à l’ouverture dépend notamment de dix opérations en trois mois après réception de la carte. Les 80 € de mobilité exigent une demande et une finalisation selon leur propre calendrier. La fiche distingue la résidence en France métropolitaine hors Monaco, le compte joint, la gratuité temporaire et la date d’ouverture définitive. La capture déjà publiée reste légendée « novembre ». Les nouvelles pièces sont décrites en HTML. Le règlement prévoit l’accord préalable du proche et l’envoi individuel du lien ou la présentation du QR. La configuration conserve le lien personnel exact et la page oriente le public vers les règles de la banque. [Règlement BNP Paribas, modalités et déroulement](https://mabanque.bnpparibas/fr/ma-banque-et-moi/parrainage/reglement-parrainage) · [Conditions d’ouverture](https://mabanque.bnpparibas/fr/devenir-client-bnp-paribas/conditions-eligibilite).

### /code-parrainage-ace-money-transfer

**Intention.** Savoir quand saisir 4262293 et si les 10 € réduisent le premier paiement ou un suivant. Les résultats Le Parrain et ParrainGo mettent en avant le crédit de 10 €. Parrain de Confiance présente l’offre en livres. La fiche BonusFoundry, en anglais, décrit le même identifiant et l’offre initiale. Les résultats d’annuaires ont été utilisés pour l’intention uniquement. [Le Parrain](https://leparrain.com/parrainages/ace-money-transfer) · [ParrainGo](https://parraingo.fr/sites/ace-money-transfer) · [Parrain de Confiance](https://www.parraindeconfiance.com/offres/ace-money-transfer/) · [BonusFoundry](https://bonusfoundry.com/providers/ace-money-transfer/referral-code).

**Après.** Le texte suit deux opérations et distingue montant envoyé, portefeuille du filleul et part utilisable plus tard. Les règles contractuelles plafonnent chaque utilisation à 50 % de la valeur du crédit. Pour 10 € intacts, cela donne jusqu’à 5 € sur une opération ultérieure. La fiche distingue les seuils de 100 EUR et 200 CAD, les vérifications, les reprises de crédit et le rattachement à l’inscription. La version EN exclut Nigeria, Brésil et Corée du Sud du programme bilatéral, la version FR ne cite que le Nigeria. Autorisation de diffusion confirmée par le propriétaire. Le lien préservé transmet bien 4262293 à l’inscription officielle. La destination a répondu 403 avec une vérification Cloudflare dans Chrome et curl. Aucun dossier ouvert ni versement de prime testé. La saisie dans l’application est expliquée. [Règlement EN](https://acemoneytransfer.com/terms-and-conditions-wallet) · [Version FR](https://acemoneytransfer.com/fr/terms-and-conditions-wallet) · [Barème EUR](https://acemoneytransfer.com/blog/how-to-earn-big-with-the-ace-invite-a-friend-program-instant-rewards-wallet-credits-monthly-prizes).

### /transfert-argent

**Intention.** Choisir entre des applications pour un premier envoi ou des envois réguliers, avant de consulter une marque ou un trajet précis. ConnectBanque compare les usages, Finclusif sépare les prix ordinaires des promotions et Démarches Étrangers relie origines, réception et affiliations. BonusFoundry organise un catalogue international par fournisseur et avantage. [ConnectBanque](https://www.connectbanque.com/fr/guide/transfert-argent-international) · [Finclusif](https://finclusif.fr/international/envoyer-argent-etranger/comparatif-frais-transfert/) · [Démarches Étrangers](https://demarchesetrangers.fr/blog/envoyer-argent-etranger-france) · [Catalogue BonusFoundry](https://bonusfoundry.com/providers).

**Après.** Le tableau et les cartes utilisent les offres publiées. Le lecteur peut distinguer résidence documentée, remise au paiement, crédit sur le premier envoi et crédit futur. Le filtre de résidence porte à la fois sur le tableau et les cartes. Il fonctionne dans l’onglet sans créer d’URL de facette. L’état vide invite à effacer le filtre ou consulter les guides. La page relie les quatre fiches, le guide Maroc et le guide géographique.

### /methode et /confidentialite

**Méthode.** La page explique le lien entre les deux sites, les limites de la sélection, les intérêts de l’éditeur, l’usage des captures et des règlements, les divergences chez BNP et ACE et l’actualisation manuelle. Elle renvoie aux exemples et à la page contact existante. Les coordonnées de `publisher.ts` sont vides. L’éditeur doit fournir une identité publiable et un moyen de contact réel pour permettre le signalement effectif. Aucun auteur ni service de réclamation inventé.

**Confidentialité.** La recherche s’effectue sur le catalogue dans le navigateur, mais son formulaire GET transmet la requête dans l’URL. Le choix de résidence est placé dans sessionStorage. Le texte précise le rôle de l’hébergeur et les identifiants des invitations sortantes. Aucun script d’analytics, de consentement ou de publicité repéré dans le dépôt. L’éditeur doit vérifier les intégrations activées hors dépôt et la conservation effective des journaux chez l’hébergeur. Accès depuis le pied de page et politique robots conservés.

## Publication manuelle et suivi

L’échéance reste une information sur la période couverte par la source. Le statut vient du registre éditorial. Après cette date, les textes, boutons, titres, canoniques, listes, sitemap et llms.txt gardent leur contenu jusqu’à décision manuelle de l’éditeur. Une fiche publiée reste techniquement indexable, y compris lorsqu’elle est classée manuellement comme expirée. Une nouvelle campagne demande une mise à jour des données, suivie d’un build et d’une publication. Google décide de l’indexation effective et de la canonique sélectionnée.

### Recette du build corrigé

| Contrôle | Résultat observé |
|---|---|
| TypeScript, ESLint, catalogue | `npm run typecheck` et `npm run lint` réussis. Le validateur accepte les six fiches et trois guides. |
| Tests unitaires | `npm test` réussi, **13 tests**. Les tests couvrent le changement manuel de statut, la persistance des banques au catalogue et les deux types d’échéance. |
| Build de production | `npm run build` réussi avec Next.js 16.4.6. Les deux fiches bancaires, la catégorie Transfert d’argent et le guide Maroc sont prérendus. |
| Navigateur | `npm run test:browser` réussi, **14 tests**. Chrome avec et sans JavaScript, largeurs de 320 à 1 440 px, copie au clavier et repli manuel, filtre, FAQ, navigation, images et liens. Le premier passage a détecté le bouton BoursoBank trop bas à 320 px. L’introduction a été raccourcie. Le test de presse-papiers a nécessité une exécution hors sandbox pour la compilation esbuild. |
| Découverte | `node scripts/check-discovery.mjs http://127.0.0.1:3189` réussi. **17 pages canoniques**, **17 liens** dans llms.txt et **23 chemins internes** contrôlés. Vraies 404 sur chemins inconnus, titres et descriptions distincts, ancres HTML et liens rémunérés testés. |
| Échéances franchies | Même build lancé avec une horloge au 7 décembre 2026 puis au 5 janvier 2027. **14 réponses identiques** pour les champs comparés, incluant l’accueil, les listes, les deux banques, les fiches de transfert ciblées, le guide, le texte principal des pages, les boutons, les liens, les titres, descriptions, canoniques, directives robots, JSON-LD, le XML et le texte de découverte. |

Les huit pages HTML signalées et les deux témoins renvoient **200, text/html; charset=utf-8**. Aucun X-Robots-Tag restrictif, canonical HTTP contradictoire, débordement de page à 360 px ni erreur JavaScript captée sur ces visites. Même H1 et même quantité de texte principal entre la réponse rendue sans JavaScript et la page hydratée, avant et après. Aucune page indexable orpheline dans le périmètre parcouru. Les deux ressources techniques répondent directement, sans canonique de page HTML ni entrée dans le sitemap. Le XML déclare le bon espace de noms et robots.txt le référence. Le fichier llms.txt ne transmet aucune invitation personnelle à jeton.

Ria et Sendwave conservent leurs modules d’offres, leurs articles et leurs codes. La différence de longueur du texte rendu vient du libellé commun qui indique la dernière consultation des sources. Les liens de comparaison des fiches réécrites sont plus ciblés. La fiche Taptap reste à deux clics par la catégorie et reçoit un lien contextuel depuis ACE. Le guide et les fiches se renvoient vers la méthode, les conditions du fournisseur et les usages pertinents. Les contenus financiers, échéances et exemples restent lisibles en HTML. Aucun balisage d’avis, prix, note ou mécanisme spécifique de classement IA ajouté. [Contenu utile selon Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Recherche générative](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

### Performance et limites de mesure

Une navigation Chrome par page et par largeur, fenêtre haute de 900 px, même contexte par largeur, réseau et processeur sans ralentissement imposé. Les observations LCP et CLS utilisent PerformanceObserver après chargement des polices et accalmie réseau. L’origine publique utilise le CDN, la seconde colonne de mesures un serveur local. Ces valeurs ponctuelles permettent de repérer des anomalies de rendu. Elles ne quantifient pas un gain attribuable aux modifications.

| Page | Largeur | Production avant, LCP ms / CLS | Local après, LCP ms / CLS |
|---|---:|---:|---:|
| Guide Maroc | 390 | 792 / 0,0273 | 640 / 0,0154 |
| BoursoBank | 390 | 524 / 0,0027 | 252 / 0 |
| Transfert d’argent | 390 | 268 / 0 | 232 / 0 |
| Guide Maroc | 1 440 | 764 / 0,0108 | 252 / 0,0120 |
| BoursoBank | 1 440 | 688 / 0,0114 | 216 / 0 |
| Transfert d’argent | 1 440 | 348 / 0 | 156 / 0 |

L’API publique PageSpeed Insights a retourné HTTP 429. Les Core Web Vitals de terrain et l’INP restent inconnus. Le propriétaire a écarté l’inspection Search Console de cette recette. Statut d’indexation actuel, canonique choisie, dernière exploration postérieure au relevé, lecture effective du sitemap, historique des performances, actions manuelles et alertes de sécurité restent sans mesure authentifiée dans cet audit.

### Contrôles à disposition du propriétaire

**J0 après publication.** Refaire les contrôles HTTP, HTML initial et rendu sur le domaine public. Dans Search Console, vérifier la propriété de domaine, les actions manuelles et problèmes de sécurité. Pour chacune des huit pages HTML, noter séparément statut enregistré, dernière exploration, canonique choisie par Google, canonique déclarée, sitemap référent et résultat du test en direct. Examiner le HTML et la capture rendue. Contrôler aussi les deux témoins Ria et Sendwave. Vérifier la lecture du sitemap dans le rapport Sitemaps.

**J7, J14 et J30.** Relever pour chaque URL les impressions, clics, CTR, requêtes, pays et date de réexploration avec une fenêtre comparable. Noter le jour de publication pour distinguer les données antérieures. Après déploiement et contrôle, le propriétaire peut demander une nouvelle exploration des pages substantiellement modifiées. Aucune demande n’a été envoyée. Les deux fichiers techniques restent hors de cette procédure. Si Google explore à nouveau une page et la laisse exclue, examiner sa canonique choisie, la pertinence du contenu sur les requêtes observées et les liens réellement découverts avant de décider d’une autre réécriture. [Demander une nouvelle exploration](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) · [Périmètre de l’Indexing API](https://developers.google.com/search/apis/indexing-api/v3/using-api).
