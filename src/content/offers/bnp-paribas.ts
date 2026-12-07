import type { ReferralOffer } from "@/lib/schemas";

const program = "https://mabanque.bnpparibas/fr/ma-banque-et-moi/parrainage";
const rules = program + "/reglement-parrainage";
const checked = "2026-12-07";
export const bnpCampaign = {
  inviteeRewardMax: 160, sponsorReward: 80,
  deadline: "2027-01-04T15:00:00+01:00",
  proofImage: { src: "/images/bnp-paribas-parrainage-novembre-2026.webp", width: 820, height: 1600 },
};
const endDate = "4 janvier 2027 à 15 h";
const sourceNote = "Les deux écrans Mes Comptes communiqués le 7 décembre 2026 établissent l’échéance, le produit et le plafond du filleul. Le règlement de BNP Paribas détaille les versements et le parcours d’invitation. La capture illustrée de novembre correspond à la campagne précédente.";
export const bnpParibas = {
  id: "bnp-paribas", brandId: "bnp-paribas", brandName: "BNP Paribas", category: "banques",
  slug: "parrainage-bnp-paribas", publication: "published", status: "active",
  title: "Parrainage BNP Paribas pour un premier compte avec carte Visa",
  description: "Comprendre les conditions de carte, le délai de mobilité Facilimouv’ et le parcours par lien ou QR pour un premier compte BNP Paribas.",
  bonusSummary: `Jusqu’à 160 € pour le filleul avec Esprit Libre Référence, carte Visa et mobilité. Demande avant le ${endDate} en France métropolitaine, hors Monaco.`,
  benefitToInvitee: "80 € après ouverture et usage de la carte, plus 80 € sous conditions de mobilité.",
  benefitToReferrer: "Le parrain peut recevoir une prime si la banque valide le parrainage.",
  referralUrl: "https://mabanque.bnpparibas/fr/parrainage-filleul/?code=PARBNP1601ANEL2&token=283GD892",
  officialUrl: rules, eligibilityCountries: ["FR"],
  geographicScopeNote: "Résidence en France métropolitaine, hors Monaco, selon les conditions du compte du parrain. Première ouverture à titre personnel.",
  expiresAtInstant: bnpCampaign.deadline, verifiedAt: checked, updatedAt: checked,
  ownerConfirmation: "Lien historique fourni en novembre. Deux écrans de l’application fournis le 7 décembre pour la campagne de janvier.",
  publicSharingEvidence: "Le règlement prévoit une invitation individuelle avec accord préalable du proche. Le lien personnel reste dans la configuration et la page renvoie au règlement.",
  disclosure: "L’éditeur peut recevoir une prime pour un parrainage validé. L’invitation se transmet directement à un proche après son accord.",
  editorial: {
    shortTitle: "BNP Paribas", seoTitle: "Parrainage BNP Paribas : conditions de carte et de mobilité",
    market: "France métropolitaine · premier compte", discount: "Jusqu’à 160 €", rewardLabel: "pour le filleul sous conditions",
    answer: `L’invitation affichée dans Mes Comptes prévoit jusqu’à 160 € pour le filleul. Pour la première prime de 80 €, il faut un premier compte avec Esprit Libre Référence, une Visa éligible et dix opérations par carte. La seconde prime de 80 € dépend de Facilimouv’. La demande doit commencer avant le ${endDate}.`,
    validationNote: "La banque décide de l’ouverture définitive. Le délai des opérations carte part de la réception de la carte.",
    extraFacts: [
      { label: "Échéance de la demande", value: endDate + " (heure de Paris)." },
      { label: "Carte", value: "Visa Origin, Classic ou Premier avec les Services Essentiels d’Esprit Libre Référence." },
      { label: "Premier compte joint", value: "Une seule prime pour les deux cotitulaires. La banque additionne les opérations des cartes rattachées à ce compte." },
      { label: "Invitation", value: "Lien ou QR personnel transmis par le parrain après accord du filleul." },
    ],
    observation: sourceNote, officialSite: rules,
  },
  conditions: [
    "Le filleul doit être une personne physique majeure et capable agissant pour ses besoins privés, nouvelle cliente de BNP Paribas. La banque examine les justificatifs. La demande peut porter sur un compte de dépôt individuel ou joint.",
    "Le règlement fixe l’ouverture définitive au plus tard au 4 avril 2027. Une demande dans les délais et une ouverture effectivement acceptée sont deux étapes distinctes.",
    "L’offre est limitée à une prime par personne et par compte et ne se cumule pas avec une autre offre commerciale en cours. La gratuité d’un an concerne les services visés par la formule.",
  ],
  sources: [
    { label: "BNP Paribas · Règlement, primes et déroulement de l’opération", url: rules, checkedAt: checked },
    { label: "BNP Paribas · Conditions pour une ouverture en ligne", url: "https://mabanque.bnpparibas/fr/devenir-client-bnp-paribas/conditions-eligibilite", checkedAt: checked },
  ],
  faq: [
    { question: "Quel code saisir pour mon premier compte ?", answer: "Demandez le lien ou le QR à votre parrain et commencez la demande depuis cette invitation. La banque identifie le parrain dans ce parcours." },
    { question: "Les dix opérations suffisent-elles pour obtenir 160 € ?", answer: "Elles font partie des conditions de la première prime de 80 €. Pour recevoir les 80 € de mobilité en plus, il faut aussi demander et finaliser Facilimouv’ dans ses propres délais." },
    { question: "À partir de quand compter les trois mois ?", answer: "Pour les dix paiements ou retraits, comptez à partir de la réception de la carte. Pour le délai de quinze jours de finalisation de la mobilité, partez de l’ouverture définitive du compte." },
  ],
} satisfies ReferralOffer;

export function bnpPresentation(status: ReferralOffer["status"]) {
  // Le règlement requiert une invitation individuelle acceptée par le proche.
  const view = { ...bnpParibas, status, referralUrl: undefined };
  if (status === "active") return view;
  const title = "Parrainage BNP Paribas : conditions de la campagne terminée";
  return { ...view, title, description: "Retrouver les conditions de carte et de mobilité applicables aux dossiers de la campagne passée.",
    editorial: { ...view.editorial, seoTitle: title, market: "Archive de la campagne", discount: "Campagne", rewardLabel: "terminée",
      answer: `La campagne documentée le 7 décembre 2026 a pris fin le ${endDate}. Les conditions ci-dessous concernent les dossiers engagés pendant cette période.` },
  };
}
