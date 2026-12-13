import type { ReferralOffer } from "@/lib/schemas";

const code = "I4H9G";
const reviewed = "2026-12-13";
const rules = "https://www.sendwave.com/fr/terms-and-conditions/referral-program";

export const sendwave = {
  id: "sendwave", brandId: "sendwave", brandName: "Sendwave", category: "transfert-argent",
  slug: "code-parrainage-sendwave", publication: "published", status: "active",
  title: `Code de parrainage Sendwave ${code} pour obtenir 20 € de crédit`,
  description: `Obtenez 20 € de crédit avec le code de parrainage Sendwave ${code}. Découvrez où le saisir et comment vérifier le bonus avant votre premier envoi.`,
  referralCode: code, officialUrl: rules,
  eligibilityCountries: ["FR"], sendingCountries: ["FR"], currency: "EUR",
  verifiedAt: "2026-12-13", updatedAt: reviewed,
  bonusSummary: `Depuis la France, notre code ${code} donne 20 € de crédit sur le premier transfert éligible. Vérifiez le minimum éventuel pour votre destination.`,
  benefitToInvitee: "20 € de crédit à utiliser sur le premier transfert éligible depuis la France.",
  benefitToReferrer: "20 € de crédit pour un prochain envoi, après la livraison du premier transfert éligible du filleul.",
  ownerConfirmation: "La capture du compte français de l’éditeur indique I4H9G à la rubrique « Your code ».",
  publicSharingEvidence: "L’éditeur fournit son invitation pour diffusion sur CodeParrainage.co. L’étape 1 de l’invitation décrit le partage de son code personnel.",
  disclosure: "CodeParrainage.co peut recevoir un crédit si votre premier envoi éligible est livré.",
  editorial: {
    seoTitle: `Code parrainage Sendwave ${code} – 20 € de crédit`, shortTitle: "Code parrainage Sendwave",
    market: "France · compte en euros", discount: "20 €", rewardLabel: "de crédit pour le filleul",
    answer: `Notre code de parrainage Sendwave est ${code}. Saisissez-le dans l’application avant votre première transaction pour obtenir 20 € de crédit sur votre premier transfert éligible depuis la France.`,
    minimumNote: "Sendwave peut fixer un minimum selon le pays d’envoi et la destination. Vérifiez le seuil dans l’application.",
    validationNote: "Le récapitulatif doit afficher votre crédit avant le paiement.",
    extraFacts: [
      { label: "Qui peut en profiter ?", value: "Un nouveau client qui n’a encore effectué aucune transaction dans l’application." },
      { label: "Quand saisir le code ?", value: "À l’inscription ou depuis le profil, avant la première transaction." },
    ],
    observation: "Nous avons lu le code et les montants sur l’invitation de notre compte français en euros. Nous avons vérifié l’éligibilité dans les règles du parrainage et le nom du menu de saisie dans les conditions des codes promotionnels.",
    officialSite: "https://www.sendwave.com/fr",
  },
  conditions: [
    "Sendwave peut réserver le crédit à certains trajets. Vérifiez que l’offre apparaît pour le pays depuis lequel vous envoyez et celui où votre proche recevra l’argent.",
    "Sendwave peut demander une pièce d’identité avant de traiter le transfert ou d’accorder le crédit.",
    "Des frais de transfert peuvent s’appliquer. Le devis dans l’application indique le montant qui sera débité.",
  ],
  sources: [
    { label: "Sendwave · Conditions du programme de parrainage", url: rules, checkedAt: reviewed },
    { label: "Sendwave · Conditions des codes promotionnels et menu de saisie", url: "https://www.sendwave.com/fr/terms-and-conditions/promo-code-promotion", checkedAt: reviewed },
    { label: "Sendwave · Contacter l’assistance", url: "https://www.sendwave.com/fr/contact", checkedAt: reviewed },
  ],
  faq: [
    { question: "J’ai déjà un compte Sendwave sans transfert. Puis-je saisir le code ?", answer: "Oui, si vous êtes un nouveau client et n’avez encore effectué aucune transaction dans l’application. Ouvrez votre profil et saisissez le code avant le premier envoi." },
    { question: "J’ai oublié le code lors de mon premier envoi. Puis-je l’ajouter après ?", answer: "Non. Le programme exige la saisie du code avant la première transaction." },
    { question: "Quel montant minimum faut-il envoyer ?", answer: "L’invitation ne précise aucun seuil. Sendwave peut imposer un minimum pour votre trajet. Consultez les conditions affichées après avoir choisi le pays d’envoi et la destination." },
    { question: "Que faire si les 20 € de crédit ne s’affichent pas ?", answer: `Vérifiez le trajet, le minimum éventuel et la saisie de ${code}. Le premier caractère est la lettre I majuscule et non le chiffre 1. Si le crédit reste absent, contactez l’assistance dans l’application avant de payer.` },
    { question: "Que signifie « Sendwave referral code » ?", answer: "« Sendwave referral code » signifie « code de parrainage Sendwave ». C’est le code personnel qu’un utilisateur partage pour inviter un nouveau client." },
  ],
} satisfies ReferralOffer;
