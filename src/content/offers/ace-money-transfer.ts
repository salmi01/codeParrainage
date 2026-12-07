import type { ReferralOffer } from "@/lib/schemas";

const code = "4262293";
const reviewed = "2026-12-07";
const rules = "https://acemoneytransfer.com/terms-and-conditions-wallet";
const frenchRules = "https://acemoneytransfer.com/fr/terms-and-conditions-wallet";
const invitation = "https://acemoneytransfer.eu.go.link/acemoneytransfer.com/referral-link/?referral_code=4262293&adj_t=1fbed427&adj_deep_link=https%3A%2F%2Facemoneytransfer.com%2Freferral-link%3Freferral_code%3D4262293&adj_fallback=https%3A%2F%2Facemoneytransfer.com%2Fsign-up%3Freferral_code%3D4262293&adj_redirect_macos=https%3A%2F%2Facemoneytransfer.com%2Fsign-up%3Freferral_code%3D4262293";

export const aceMoneyTransfer = {
  id: "ace-money-transfer", brandId: "ace-money-transfer", brandName: "ACE Money Transfer",
  slug: "code-parrainage-ace-money-transfer", category: "transfert-argent", publication: "published", status: "active",
  title: `Code parrainage ACE Money Transfer : 10 € avec le code ${code}`,
  description: `Code de parrainage ACE ${code} : comment un premier envoi admissible de 100 € en EUR peut alimenter ACE Wallet, et quelle part du crédit utiliser ensuite.`,
  referralCode: code, referralUrl: invitation, officialUrl: rules,
  eligibilityCountries: [], currency: "EUR", minimumTransfer: "100",
  geographicScopeNote: "Vérifiez le pays d’envoi et la devise de départ dans ACE. Les envois vers le Nigeria, le Brésil ou la Corée du Sud sont exclus de l’offre de 10 € pour le filleul.",
  bonusSummary: "10 € en crédits ACE Wallet pour le filleul après un premier transfert payé d’au moins 100 € en EUR, sur un trajet admissible et après les contrôles ACE.",
  benefitToInvitee: "10 € de crédit dans le portefeuille ACE du nouveau client, utilisables sur de futurs transferts.",
  benefitToReferrer: "10 € en crédits ACE Wallet dans le programme bilatéral pour un parrainage EUR admissible.",
  verifiedAt: reviewed, updatedAt: reviewed,
  ownerConfirmation: "Le code du brief concorde avec le bouton d’invitation publié sur BonusFoundry et avec le code transmis à la page d’inscription ACE.",
  publicSharingEvidence: "Le propriétaire a confirmé le 7 décembre 2026 disposer de l’autorisation de diffuser son invitation sur CodeParrainage.co. Les règles ACE décrivent le rattachement à l’inscription.",
  disclosure: "L’éditeur peut recevoir un crédit de parrainage si vous utilisez son invitation et réalisez un transfert éligible.",
  editorial: {
    seoTitle: `Code parrainage ACE Money Transfer ${code} et crédits ACE Wallet`, shortTitle: "ACE Money Transfer",
    market: "Offre en euros · nouveau client", discount: "10 €", rewardLabel: "de crédits ACE Wallet pour le filleul",
    answer: `Le code personnel ${code} s’associe à l’inscription. Dans le programme en euros, un premier transfert payé d’au moins 100 € peut donner 10 € en crédits ACE Wallet après contrôle. Le crédit sert aux envois suivants.`,
    minimumNote: "Si vous payez dans une autre devise, vérifiez le seuil correspondant dans ACE.",
    validationNote: "ACE attribue les crédits après acceptation du transfert payé et validation des contrôles d’identité, de lutte contre le blanchiment et de fraude.",
    extraFacts: [
      { label: "Attribution du code", value: "À la création du compte, par le lien personnel ou par saisie du code." },
      { label: "Règles officielles", value: "Consulter les conditions ACE et les exclusions par destination", url: rules },
    ],
    showVerificationDate: true,
    observation: "Le 7 décembre 2026, nous avons comparé les règles du portefeuille en anglais et en français et le barème en euros publié par ACE. Le lien personnel transmet le code à l’adresse officielle d’inscription. L’acceptation de ce code dans un compte neuf reste à vérifier.",
    officialSite: "https://acemoneytransfer.com/fr",
  },
  conditions: [
    "L’invitation doit être associée à un nouveau compte dès l’inscription. En présence de plusieurs codes, ACE retient celui utilisé lors de la création du compte.",
    "Les règles anglaises, en vigueur depuis le 20 novembre 2025, excluent les transferts vers le Nigeria, le Brésil et la Corée du Sud du programme qui récompense le parrain et le filleul. La page française ne cite que le Nigeria. Pour ces trois destinations, ne comptez pas sur les 10 €.",
    "Le régime propre au Nigeria réserve la récompense au parrain sous conditions. Le filleul qui envoie au Nigeria ne reçoit aucun crédit de ce programme.",
    "ACE peut refuser le bonus pour un client déjà inscrit, des comptes multiples ou fictifs, un parrainage au sein du même foyer ou un autre abus du programme.",
    "Une annulation, un remboursement, une contestation de paiement ou une fraude peuvent entraîner la reprise des crédits déjà accordés.",
  ],
  sources: [
    { label: "ACE Money Transfer · Conditions du portefeuille et du parrainage (EN)", url: rules, checkedAt: reviewed },
    { label: "ACE Money Transfer · Conditions sur le site français (FR)", url: frenchRules, checkedAt: reviewed },
    { label: "ACE Money Transfer · Barème des récompenses par devise, dont l’euro", url: "https://acemoneytransfer.com/blog/how-to-earn-big-with-the-ace-invite-a-friend-program-instant-rewards-wallet-credits-monthly-prizes", checkedAt: reviewed },
    { label: "BonusFoundry · Code personnel et invitation de l’éditeur", url: "https://bonusfoundry.com/providers/ace-money-transfer/referral-code", checkedAt: reviewed },
  ],
  faq: [
    { question: "Un transfert de 95 € puis un autre de 5 € suffit-il ?", answer: "Le seuil EUR de 100 € porte sur un transfert admissible payé. Additionner deux opérations ne permet pas d’atteindre ce seuil pour le premier transfert." },
    { question: "Que devient le crédit si le transfert est remboursé ?", answer: "ACE peut reprendre le crédit attribué si le paiement initial est annulé, remboursé ou contesté. Consultez le statut du transfert d’origine quand un crédit disparaît du portefeuille." },
    { question: "J’ai déjà créé le compte. Puis-je ajouter un autre parrain ?", answer: "Le règlement retient le code utilisé lors de l’inscription. En cas d’erreur, contactez ACE avant de payer. Une deuxième inscription peut entraîner un refus." },
  ],
} satisfies ReferralOffer;
