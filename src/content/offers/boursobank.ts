import type { ReferralOffer } from "@/lib/schemas";

const official = "https://www.boursobank.com/bon-plan/parrainage-boursobank";
const help = "https://www.boursobank.com/aide-en-ligne/";
export const checked = "2026-12-07";
const opening = 60;
export const deposits = [
  { minimum: 1, maximum: 49, reward: 10 },
  { minimum: 50, maximum: 299, reward: 40 },
  { minimum: 300, maximum: null, reward: 80 },
];
export const cardPeriods = [
  { firstDay: 1, lastDay: 30, reward: 20 },
  { firstDay: 31, lastDay: 60, reward: 30 },
  { firstDay: 61, lastDay: 90, reward: 30 },
];
const topDeposit = deposits[deposits.length - 1];
const card = cardPeriods.reduce((sum, period) => sum + period.reward, 0);
const mobility = 80;
export const withoutMobility = opening + topDeposit.reward + card;
export const total = withoutMobility + mobility;
export const observed = "2026-11-28";
const closes = "2026-12-08T14:00:00+01:00";
function dateLabel(value: string) {
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "Europe/Paris" }).format(new Date(value)).replace(/^1 /, "1er ");
}
export const observation = dateLabel(observed);
const closingTime = new Intl.DateTimeFormat("fr-FR", { hour: "numeric", minute: "2-digit", timeZone: "Europe/Paris" }).format(new Date(closes)).replace(":00", " h");
export const deadline = dateLabel(closes) + " à " + closingTime;
const channel = "Le parrain peut recevoir une récompense si votre invitation aboutit.";
const historical = `La campagne observée le ${dateLabel(checked)} prévoyait jusqu’à ${total} € pour le filleul. Son échéance était fixée au ${deadline} (heure de Paris).`;
const steps = [
  { label: "Ouverture du compte", value: `${opening} € après la première ouverture effective d’un compte individuel.` },
  { label: "Premier versement", value: `Jusqu’à ${topDeposit.reward} € selon le montant déposé à l’ouverture ou dans les 30 jours suivants.` },
  { label: "Utilisation de la carte", value: `Jusqu’à ${card} € pour au moins un paiement ou retrait par période de 30 jours, pendant trois mois.` },
  { label: "Mobilité EasyMove", value: `${mobility} € pour une première mobilité réalisée dans les 30 jours suivant l’ouverture, sous conditions.` },
  { label: "Échéance de la campagne", value: deadline + " (heure de Paris)." },
];
const delays = `BoursoBank prévoit au plus deux mois après l’ouverture pour les ${opening} €. Pour le premier versement, le délai annoncé est de sept jours après le dépôt, avec un maximum de deux mois. Pour chaque période carte, il est de sept jours après l’opération, au plus tard dans le mois suivant. Pour EasyMove, comptez au maximum 60 jours après signature du mandat si les conditions sont remplies.`;
export const boursobank = {
  id: "boursobank", brandId: "boursobank", slug: "parrainage-boursobank", brandName: "BoursoBank",
  category: "banques", publication: "published", status: "active",
  title: "Parrainage BoursoBank (Boursorama Banque)",
  description: historical,
  bonusSummary: `Jusqu’à ${total} € pour le filleul avec ouverture, versement, carte et EasyMove. Jusqu’au ${deadline}, sous conditions.`,
  benefitToInvitee: `Jusqu’à ${withoutMobility} € pour le compte, le versement et la carte, plus ${mobility} € avec EasyMove.`,
  referralUrl: "https://bour.so/p/uTNvW2LMvcV",
  officialUrl: official, verifiedAt: checked, updatedAt: checked, expiresAtInstant: closes,
  eligibilityCountries: ["FR"],
  geographicScopeNote: "Parcours documenté pour la France. Si vous n’avez pas d’adresse fiscale française, la banque demande de contacter son service commercial pour examiner votre situation.",
  ownerConfirmation: "Lien personnel et captures de l’application fournis par le propriétaire le 28 novembre 2026.",
  publicSharingEvidence: "Le propriétaire déclare avoir l’autorisation de diffuser cette invitation sur CodeParrainage.co.",
  disclosure: channel,
  editorial: {
    shortTitle: "BoursoBank (Boursorama)", seoTitle: "Parrainage BoursoBank : versement, carte et prime EasyMove",
    answer: `L’invitation du 4 au ${deadline} prévoit jusqu’à ${withoutMobility} € pour l’ouverture, le dépôt et la carte. Avec EasyMove, le filleul peut atteindre ${total} €. Le barème concerne un premier compte individuel.`,
    market: `Jusqu’au ${deadline} (Paris)`, discount: `Jusqu’à ${total} €`, rewardLabel: "pour le filleul, sous conditions",
    validationNote: "BoursoBank examine la demande et verse chaque prime lorsque ses conditions sont remplies.",
    observation: `Le parcours personnel du filleul et le règlement public ont été consultés le ${dateLabel(checked)}. Ils affichent la campagne du 4 au ${deadline}. Les captures conservées plus bas proviennent du compte du parrain le ${observation}.`,
    officialSite: official, extraFacts: steps,
  },
  conditions: [
    "Le filleul doit être une personne physique majeure, juridiquement capable, qui n’a jamais été cliente de BoursoBank. Les comptes joints et professionnels sont exclus. L’offre est limitée à une par personne et ne se cumule pas avec une autre offre.",
    "Le premier versement est destiné au nouveau compte. Les paiements, retraits et opérations de mobilité pris en compte doivent concerner ce compte.",
    "Préparez une pièce d’identité valide. Si la banque vous demande un IBAN, il doit correspondre à un compte en France à votre nom. Pour une adresse fiscale, un IBAN ou un numéro de téléphone hors de France, vérifiez votre parcours avec le service commercial.",
    "Dans l’application, un dossier incomplet après cinq jours ouvrés est à recommencer. Effectuez le versement après la signature électronique du contrat. Hors application, le dossier et les justificatifs doivent être complets dans les deux mois de la demande.",
    "Une clôture dans les 24 mois peut entraîner la reprise des primes dans les cas prévus au règlement. L’arrêt de la domiciliation dans les 24 mois peut aussi entraîner la reprise de la prime EasyMove.",
  ],
  sources: [
    { label: "BoursoBank · Campagne et conditions intégrales", url: official, checkedAt: checked },
    { label: "BoursoBank · Qui peut être filleul ?", url: help + "bons-plans-parrainage/parrainage/question/qui-puis-je-parrainer-74249004", checkedAt: checked },
    { label: "BoursoBank · Ouverture en ligne et justificatifs", url: help + "prospects/ouverture-de-compte/question/comment-ouvrir-mon-compte-et-quels-sont-les-justificatifs-a-transmettre-20797856", checkedAt: checked },
  ],
  faq: [
    { question: "Quel est le code de parrainage BoursoBank ou Boursorama ?", answer: "Le bouton de cette fiche ouvre l’invitation personnelle sur le site de BoursoBank. Aucun code distinct ne nous a été fourni. Commencez par le lien et vérifiez que le parcours affiche l’offre de parrainage." },
    { question: `Comment obtenir les ${total} € ?`, answer: `Le plafond réunit ${opening} € pour l’ouverture, ${topDeposit.reward} € pour un premier versement d’au moins ${topDeposit.minimum} €, ${card} € pour la carte et ${mobility} € pour EasyMove. Chaque partie a ses propres conditions et son propre délai.` },
    { question: "Quel premier versement faut-il faire ?", answer: `Pour obtenir la prime de dépôt maximale de ${topDeposit.reward} €, versez au moins ${topDeposit.minimum} € en une fois. Un dépôt moins élevé peut ouvrir droit à l’un des deux premiers paliers du tableau.` },
    { question: "EasyMove est-il nécessaire pour atteindre le maximum ?", answer: `Oui. Les ${mobility} € de mobilité font partie des ${total} €. Il faut signer le mandat et remplir les conditions de transfert des opérations récurrentes.` },
    { question: "Combien peut-on recevoir sans EasyMove ?", answer: `Jusqu’à ${withoutMobility} € pour le filleul si les conditions d’ouverture, de premier versement et d’utilisation de la carte sont remplies.` },
    { question: "Quelles opérations par carte sont prises en compte ?", answer: "Un paiement ou un retrait réalisé avec la carte du nouveau compte est admissible. Il en faut au moins un dans chacune des trois périodes indiquées dans le tableau des opérations carte." },
    { question: "Boursorama Banque et BoursoBank sont-elles la même banque ?", answer: "Oui. BoursoBank est le nom actuel de Boursorama Banque. L’invitation présentée ici concerne un premier compte auprès de cette banque." },
    { question: "Quand les primes sont-elles versées ?", answer: delays },
  ],
} satisfies ReferralOffer;

export function boursoPresentation(status: ReferralOffer["status"]) {
  if (status === "active") return {
    ...boursobank, description: "Parrainage BoursoBank pour un premier compte individuel. Retrouvez le barème du premier versement, le calendrier des opérations carte et les conditions EasyMove.",
  };
  const label = status === "expired" ? "campagne terminée" : "offre à revérifier";
  const title = "Parrainage BoursoBank (Boursorama) : " + label;
  return {
    ...boursobank, status, title, description: "La campagne documentée est terminée. Retrouvez les conditions applicables aux dossiers déjà ouverts et les délais de versement des primes.", referralUrl: undefined,
    editorial: { ...boursobank.editorial, seoTitle: title, answer: historical, market: "France · Offre observée", discount: "Parrainage", rewardLabel: label },
    faq: [
      { question: "Cette invitation donne-t-elle encore droit à la prime ?", answer: `Les conditions reproduites ici sont celles de la campagne observée le ${dateLabel(checked)}. Consultez l’offre en vigueur auprès de BoursoBank avant toute nouvelle demande.` },
      { question: "J’ai ouvert mon compte pendant cette campagne. Quand les primes étaient-elles prévues ?", answer: delays },
    ],
  };
}

