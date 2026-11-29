// Documents consultés pour le trajet. Les offres personnelles restent dans le catalogue.
export const moroccoSources = {
  "ria-maroc": "https://www.riamoneytransfer.com/fr-fr/send-money-to-morocco/",
  "ria-conditions-france": "https://www.riamoneytransfer.com/fr-fr/refer-a-friend-terms/",
  "ria-envoi": "https://help.riamoneytransfer.com/hc/fr-fr/articles/4406285759377-Comment-envoyer-de-l-argent-avec-Ria",
  "sendwave-france": "https://www.sendwave.com/fr/countries/morocco/fr",
  "sendwave-maroc": "https://www.sendwave.com/fr/support?to=ma",
  "taptap-maroc": "https://support.taptapsend.com/fr/receiving-countries/how-can-i-send-money-to-morocco",
  "taptap-reseaux": "https://www.taptapsend.com/fr/send-money-to/morocco",
  "taptap-codes": "https://support.taptapsend.com/fr/bonus-and-referrals/how-do-referral-codes-and-promo-codes-work",
  "ace-maroc": "https://acemoneytransfer.com/fr/Morocco/Send-Money-to-Morocco",
  "ace-banque": "https://acemoneytransfer.com/blog/can-i-send-to-bcp-bank-morocco-from-france-with-ace",
  "ace-retrait": "https://acemoneytransfer.com/fr/blog/new-cash-pick-up-locations-in-morocco-bmce-poste-maroc-more-with-ace",
  "ace-aide": "https://acemoneytransfer.com/fr/faq",
  "bonusfoundry-maroc": "https://bonusfoundry.com/guides/best-money-transfer-apps-to-morocco",
  "bonusfoundry-ace": "https://bonusfoundry.com/providers/ace-money-transfer/referral-code",
};

type RouteFact = {
  reception: string; source: keyof typeof moroccoSources; fees: string; timing: string; use: string; invitation: string;
  evidenceLabel: string; invitationSource?: keyof typeof moroccoSources;
};

export const moroccoRoutes: Record<string, RouteFact> = {
  ria: {
    evidenceLabel: "Observation du compte France", invitationSource: "ria-conditions-france",
    reception: "Compte, retrait, portefeuille mobile ou carte Visa éligible (Visa Direct).", source: "ria-maroc",
    fees: "Le devis détaille les frais et le taux selon le paiement et la réception choisis.",
    timing: "Certains envois arrivent en quelques minutes. Pour un dépôt, la banque intervient aussi.",
    use: "Comparer plusieurs façons de remettre les MAD à la même personne.",
    invitation: "En France, le filleul doit être un nouveau client majeur et un ami, un collègue ou un membre de la famille du parrain. Saisir le code avant de confirmer le premier envoi et vérifier la remise au paiement.",
  },
  sendwave: {
    evidenceLabel: "Revue de la preuve France/EUR",
    reception: "Retrait d’espèces en MAD uniquement.", source: "sendwave-maroc",
    fees: "Sendwave intègre une marge au taux. L’application affiche les frais avant paiement.",
    timing: "Suivre l’avis de disponibilité. Une fois disponible, le retrait doit se faire dans les sept jours.",
    use: "Remettre des espèces à un proche qui peut se déplacer dans ce délai.",
    invitation: "Entrer le code dans l’application avant la première transaction. Faire confirmer le crédit sur le trajet choisi.",
  },
  "taptap-send": {
    evidenceLabel: "Observation du compte",
    reception: "Compte bancaire, Orange Money ou retrait en agence.", source: "taptap-maroc",
    fees: "Depuis la France, 2,99 € pour un retrait. Pour la banque et Orange Money, la marge est intégrée au taux, sans frais d’envoi séparés.",
    timing: "Retrait ou Orange Money généralement en quelques minutes. Dépôt le jour même ou le jour ouvré suivant, parfois visible sous deux jours ouvrés.",
    use: "Alimenter un portefeuille Orange Money ou choisir une agence près du bénéficiaire.",
    invitation: "Saisir le code sur l’écran du montant avant le premier envoi à un tiers autre que le parrain. Pour Orange Money, vérifier l’exclusion des transferts vers un portefeuille.",
  },
  "ace-money-transfer": {
    evidenceLabel: "Revue de l’invitation",
    reception: "Retrait en agence ou dépôt sur un compte, dont Banque Populaire.", source: "ace-maroc",
    fees: "Le calculateur affiche les frais, le taux appliqué et les dirhams à recevoir.",
    timing: "Se fier à l’estimation de la transaction et aux heures d’ouverture du point de retrait.",
    use: "Faire créditer un compte Banque Populaire ou retirer auprès d’un partenaire ACE.",
    invitation: "Associer le lien ou le code dès l’inscription. Le crédit, non retirable, est attribué après paiement et contrôles. Vérifier le marché d’envoi dans ACE.",
  },
};
