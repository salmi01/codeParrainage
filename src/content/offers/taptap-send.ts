import type { ReferralOffer } from "@/lib/schemas";

const code = "SALAHEDD1933";
const reviewed = "2026-11-22";
const rules = "https://www.taptapsend.com/fr/referrals-terms/referral-v4/referrals-fr4";
const help = "https://support.taptapsend.com/fr/bonus-and-referrals/how-do-referral-codes-and-promo-codes-work";
const provider = "https://bonusfoundry.com/providers/taptap-send";

export const taptapSend = {
  id: "taptap-send", brandId: "taptap-send", brandName: "Taptap Send", category: "transfert-argent",
  slug: "code-parrainage-taptap-send", publication: "published", status: "unconfirmed",
  title: "Code parrainage Taptap Send et utilisation du crédit",
  description: `Le code personnel ${code} affichait 5 € sur le compte du parrain en octobre. Où saisir un code avant le premier transfert et comment lire son solde.`,
  bonusSummary: "5 € pour le filleul sur l’offre observée. Vérifiez le montant et le minimum pour votre pays d’envoi et votre destination.",
  benefitToInvitee: "5 € de crédit sur l’offre constatée dans l’application du parrain.",
  benefitToReferrer: "10 € de crédit observés pour le parrain après le premier envoi admissible réussi du filleul.",
  referralCode: code, officialUrl: rules, eligibilityCountries: [],
  geographicScopeNote: "L’offre dépend du pays d’envoi et de la destination. La preuve disponible ne précise pas les trajets admissibles.",
  verifiedAt: "2026-10-03", updatedAt: "2026-12-07",
  ownerConfirmation: "Le brief du propriétaire et sa fiche de vérification BonusFoundry identifient le même code et les deux montants.",
  publicSharingEvidence: "Le propriétaire a confirmé le 7 décembre 2026 disposer de l’autorisation de diffuser son invitation sur CodeParrainage.co.",
  disclosure: "L’éditeur peut recevoir un crédit si vous utilisez son code et réalisez un premier transfert admissible.",
  editorial: {
    seoTitle: "Code parrainage Taptap Send : saisie, solde et expiration", shortTitle: "Taptap Send",
    market: "Preuve du 3 octobre 2026", discount: "5 € observés", rewardLabel: "montant actuel à confirmer dans l’application",
    answer: `Le compte du parrain affichait 5 € pour le filleul avec ${code} le 3 octobre 2026. Aujourd’hui, ouvrez le cadeau « Parrainages » pour connaître le montant et le seuil de votre trajet avant le premier transfert.`,
    minimumNote: "La preuve mentionne un seuil sans en indiquer le montant. Consultez l’offre de votre trajet dans l’application.",
    validationNote: "Entrez le code avant de confirmer le premier envoi. Le transfert vers un tiers autre que le parrain doit aboutir et ne pas être annulé.",
    extraFacts: [
      { label: "Qui peut en bénéficier ?", value: "Une personne qui n’a encore jamais été inscrite chez Taptap Send." },
      { label: "Utilisation du crédit", value: "Sur un envoi admissible, le crédit augmente la somme reçue par le destinataire pour le même montant payé." },
      { label: "Expiration du crédit", value: "90 jours après son attribution au compte, selon l’assistance du 16 novembre 2026." },
      { label: "Preuve de l’offre personnelle", value: "3 octobre 2026, selon la fiche de vérification BonusFoundry." },
      { label: "Revue des règles par BonusFoundry", value: "15 novembre 2026." },
    ],
    observation: "La preuve du compte date du 3 octobre 2026. Le 7 décembre, nous avons relu le règlement et l’aide de Taptap Send. Ils décrivent le partage entre proches. Le propriétaire confirme l’autorisation de diffusion du code. Le montant actuel de son invitation doit être vérifié dans l’application.",
    officialSite: "https://www.taptapsend.com/fr",
  },
  conditions: [
    "Un ancien client qui se réinscrit ne remplit pas la condition de première inscription. Taptap Send peut annuler une récompense en cas d’inscriptions multiples, de fraude présumée ou de non-respect du programme.",
    "Un code promo de campagne est fourni par Taptap Send. Le premier transfert accepte un seul code. Utilisez soit ce code de campagne, soit le code de parrainage personnel.",
    "Le solde de récompenses s’applique en totalité sur un transfert admissible. L’assistance exclut les transferts vers un portefeuille. Si le destinataire choisit un service de mobile money, faites confirmer le mode de réception précis dans l’application.",
    "Après un échec de transfert, Taptap Send recrédite le bonus utilisé. Si vous recommencez aussitôt, le solde peut encore être en cours de rétablissement. Contactez l’assistance dans l’application s’il manque toujours.",
    "Un parrain peut être récompensé pour 20 amis au maximum sur une période glissante de 30 jours.",
  ],
  faq: [
    { question: "J’ai déjà envoyé l’argent. Puis-je encore rattacher un code ?", answer: "Non. Le champ de parrainage doit être validé avant le premier envoi. Créer un deuxième compte ne rend pas l’opération admissible." },
    { question: "Mon crédit peut-il rester disponible après un envoi ?", answer: "Oui. Sur un transfert vers un portefeuille, l’aide indique que le crédit reste en attente pour le prochain envoi compatible. Surveillez sa date d’attribution, car le délai de 90 jours continue à courir." },
    { question: "Un transfert a échoué. Où est passé mon solde ?", answer: "L’application recrédite le bonus utilisé. Attendez que le solde réapparaisse avant de recommencer. S’il manque toujours, donnez la référence de l’opération à l’assistance dans l’application." },
  ],
  sources: [
    { label: "BonusFoundry · Code personnel et preuve des montants", url: provider + "/referral-code", checkedAt: reviewed },
    { label: "Taptap Send · Assistance sur les codes, les portefeuilles et l’expiration", url: help, checkedAt: "2026-12-07" },
    { label: "Taptap Send · Conditions du programme de parrainage", url: rules, checkedAt: "2026-12-07" },
    { label: "BonusFoundry · Présentation de Taptap Send", url: provider, checkedAt: reviewed },
    { label: "BonusFoundry · Guide du solde de récompenses", url: "https://bonusfoundry.com/guides/how-to-use-taptap-send-bonus-credit", checkedAt: reviewed },
  ],
} satisfies ReferralOffer;
