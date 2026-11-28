import type { ReferralOffer } from "@/lib/schemas";

const program = "https://mabanque.bnpparibas/fr/ma-banque-et-moi/parrainage";
const eligibility = "https://mabanque.bnpparibas/fr/devenir-client-bnp-paribas/conditions-eligibilite";
const lastVerifiedAt = "2026-11-28";

export const bnpCampaign = {
  inviteeRewardMax: 160, sponsorReward: 80, observedAt: "2026-11-28", campaignEndDate: "2026-12-03",
  proofImage: { src: "/images/bnp-paribas-parrainage-novembre-2026.webp", width: 820, height: 1600 },
};
const dateLabel = (iso: string) => new Intl.DateTimeFormat("fr", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));
export const observationDate = dateLabel(bnpCampaign.observedAt);
export const endDate = dateLabel(bnpCampaign.campaignEndDate);
export const invitationLabel = "Mon invitation BNP Paribas";
const maximum = bnpCampaign.inviteeRewardMax + " €";
const sponsor = bnpCampaign.sponsorReward + " €";
const terms = "premier compte BNP Paribas avec une carte Visa et l’offre Esprit Libre Référence";

export const bnpParibas = {
  id: "bnp-paribas", brandId: "bnp-paribas", brandName: "BNP Paribas", category: "banques",
  slug: "parrainage-bnp-paribas", publication: "published", status: "active",
  title: `Parrainage BNP Paribas : jusqu’à ${maximum} pour le filleul`,
  // Résumé daté utilisé aussi dans les listes et la recherche après la campagne.
  description: `Le ${observationDate}, l’invitation BNP Paribas affichait jusqu’à ${maximum} pour le filleul et ${sponsor} pour le parrain, sous conditions. Échéance affichée : ${endDate}.`,
  bonusSummary: `France · Jusqu’à ${maximum} pour le filleul sous conditions pour un premier compte avec Visa et Esprit Libre Référence. Échéance affichée : ${endDate}.`,
  benefitToInvitee: `Jusqu’à ${maximum} annoncés pour le filleul éligible. Le montant effectivement versé dépend des conditions remplies.`,
  benefitToReferrer: `${sponsor} annoncés par parrainage validé, versés sur le compte du parrain.`,
  referralUrl: "https://mabanque.bnpparibas/fr/parrainage-filleul/?code=PARBNP1601ANEL2&token=283GD892",
  officialUrl: program, eligibilityCountries: ["FR"],
  geographicScopeNote: "L’offre observée concerne la France. La banque demande une résidence en France pour l’ouverture en ligne d’un compte de particulier.",
  expiresAt: bnpCampaign.campaignEndDate, expiryTimeZone: "Europe/Paris", verifiedAt: lastVerifiedAt, updatedAt: lastVerifiedAt,
  ownerConfirmation: "Invitation fournie directement par le propriétaire avec la capture de son compte.",
  publicSharingEvidence: "L’éditeur a fourni ce lien personnel pour sa fiche. Le programme décrit le partage du lien avec l’entourage du parrain. Aucun agrément de la banque pour cet annuaire n’est revendiqué.",
  disclosure: "Ce lien est mon invitation de parrainage. Je peux percevoir une prime si votre dossier remplit les conditions BNP Paribas.",
  editorial: {
    shortTitle: "BNP Paribas", seoTitle: `Parrainage BNP Paribas : jusqu’à ${maximum} | Lien 2026`,
    market: "France · Premier compte", discount: `Jusqu’à ${maximum}`, rewardLabel: "pour le filleul, sous conditions",
    answer: `En France, le compte du parrain affichait le ${observationDate} jusqu’à ${maximum} pour le filleul et ${sponsor} pour le parrain, sous conditions. L’invitation vise un ${terms}. L’échéance affichée est le ${endDate}.`,
    validationNote: "BNP Paribas décide de l’ouverture du compte et vérifie ensuite que les conditions de la prime sont remplies.",
    extraFacts: [
      { label: "Souscription visée", value: "Premier compte, carte Visa et Esprit Libre Référence." },
      { label: "Invitation", value: "Lien personnel du parrain, accessible depuis le bouton en haut de la fiche." },
      { label: "Date d’observation", value: observationDate },
      { label: "Échéance affichée", value: endDate },
    ],
    observation: `La capture du compte du parrain du ${observationDate} documente les deux montants et la date de fin. Le règlement public consulté indique une échéance différente, le 4 janvier 2027 à 15 h. Il ne permet pas de confirmer la ventilation des primes pour cette invitation personnelle.`,
    officialSite: "https://mabanque.bnpparibas/",
  },
  conditions: [
    `La capture associe le plafond de ${maximum} à l’ouverture d’un ${terms}. Elle ne précise ni les paliers de versement ni le délai de paiement.`,
    "Pour une ouverture en ligne à titre personnel, la banque indique notamment qu’il faut être majeur et capable, résider en France et ne pas être déjà titulaire d’un compte BNP Paribas. Elle examine les justificatifs et le dossier.",
    "Avant de souscrire, lisez le règlement affiché dans votre parcours. Les critères propres à la carte, aux services ou à une éventuelle demande de mobilité bancaire doivent correspondre à votre invitation.",
  ],
  sources: [
    { label: "BNP Paribas · Présentation du parrainage", url: program, checkedAt: lastVerifiedAt },
    { label: "BNP Paribas · Règlement de la campagne publique", url: program + "/reglement-parrainage", checkedAt: lastVerifiedAt },
    { label: "BNP Paribas · Conditions générales d’éligibilité à l’ouverture en ligne", url: eligibility, checkedAt: lastVerifiedAt },
  ],
  faq: [
    { question: "Quel lien utiliser pour le parrainage BNP Paribas ?", answer: `Le bouton « ${invitationLabel} » conduit au parcours filleul sur le site de la banque. Ouvrez ce lien avant de commencer la demande.` },
    { question: "Où saisir le code de parrainage BNP Paribas ?", answer: "Cette invitation fonctionne par lien personnel. Les informations du parrain sont déjà dans le lien. Aucune saisie d’un code bonus générique n’est indiquée dans ce parcours." },
    { question: `Le filleul reçoit-il automatiquement ${maximum} ?`, answer: `Non. ${maximum} est le plafond affiché. BNP Paribas valide le dossier et les conditions de versement. La capture ne détaille pas les étapes qui donnent droit à chaque montant.` },
    { question: "Comment être éligible à cette invitation ?", answer: `La formule annoncée vise l’ouverture d’un ${terms}. Vérifiez aussi les critères de la banque et le règlement de votre invitation avant de signer.` },
    { question: "Quelle date limite figure dans le compte du parrain ?", answer: `Le ${endDate}. C’est la date visible sur la capture de cette invitation. L’heure limite n’y figure pas.` },
    { question: "Puis-je recevoir la même prime sans Esprit Libre Référence ?", answer: "La capture mentionne expressément Esprit Libre Référence. Elle ne documente aucun montant pour une souscription sans cette formule." },
    { question: "Que faire après la fin de la campagne ?", answer: "Consultez les conditions d’une invitation à jour avant de commencer votre demande. Pour un dossier déjà ouvert, conservez le règlement reçu et demandez à la banque quels délais vous concernent." },
  ],
} satisfies ReferralOffer;

export function bnpPresentation(status: ReferralOffer["status"]) {
  if (status === "active") return {
    ...bnpParibas,
    description: `Lien de parrainage BNP Paribas : jusqu’à ${maximum} pour le filleul, ${sponsor} pour le parrain, sous conditions. Offre affichée jusqu’au ${endDate}.`,
  };
  const label = status === "expired" ? "campagne terminée" : "invitation à vérifier";
  const title = "Parrainage BNP Paribas : " + label;
  const answer = `La capture du ${observationDate} documente une campagne annoncée jusqu’au ${endDate}. Consultez les conditions en vigueur auprès de BNP Paribas avant toute nouvelle demande.`;
  return {
    ...bnpParibas, status, title, description: answer,
    editorial: { ...bnpParibas.editorial, seoTitle: title, answer, market: "France · Archive de l’offre", discount: "Invitation", rewardLabel: label },
    faq: [
      { question: "Puis-je encore compter sur la prime de cette invitation ?", answer },
      { question: "Que montrait le compte du parrain ?", answer: `La capture indiquait jusqu’à ${maximum} pour le filleul et ${sponsor} pour le parrain, sous conditions.` },
      { question: "J’ai déjà déposé un dossier. Quel règlement consulter ?", answer: "Retrouvez le règlement remis lors de votre demande. La banque peut vérifier votre dossier et les conditions applicables à sa date d’ouverture." },
    ],
  };
}
