import { publisher } from "@/content/publisher";
import type { institutionalSlugs } from "./routes";

type Info = { title: string; description: string; index: boolean; sections: { heading: string; body: string }[] };
export const info: Record<typeof institutionalSlugs[number], Info> = {
  methode: {
    title: "Notre méthode de vérification", description: "Comment la rédaction de CodeParrainage choisit les invitations, vérifie les montants et distingue une campagne en cours d’une preuve ancienne.", index: true,
    sections: [
      { heading: "Qui choisit les offres ?", body: "CodeParrainage et BonusFoundry ont le même éditeur. Notre catalogue part des invitations personnelles dont l’éditeur dispose. Il couvre donc une partie du marché. La rédaction peut recevoir un crédit ou une prime si un lecteur utilise une invitation et remplit ses conditions. L’ordre des fiches dans une catégorie ne classe pas les services par prix." },
      { heading: "D’où vient le montant annoncé ?", body: "Une capture de l’application documente ce qu’un compte affichait à une date donnée. Le règlement précise les actions qui ouvrent droit à la prime. Pour un transfert, nous distinguons résidence, pays de départ, devise et destination. Pour une banque, nous rapprochons le lien personnel, la période et les produits concernés. Une reprise de la même preuve sur BonusFoundry compte comme une seule observation." },
      { heading: "Comment lire une divergence ?", body: "Chez BNP Paribas, nous avons conservé l’échéance du 3 décembre sur la capture de novembre. La fiche distingue cette archive de la campagne documentée ensuite dans Mes Comptes. Chez ACE, les règlements publiés en français et en anglais ne citent pas les mêmes destinations exclues. Nous indiquons les deux lectures pour que le lecteur puisse vérifier son trajet avant de payer." },
      { heading: "Que signifient les dates ?", body: "La mise à jour indique quand le texte a changé. La date associée à une source indique quand nous l’avons consultée. Une nouvelle lecture du règlement ne rajeunit pas la capture du compte. Les exemples de calcul sont signalés comme tels. Une revue documentaire ne permet pas d’attester qu’un lecteur a reçu une prime." },
      { heading: "Campagnes terminées et corrections", body: "Les échéances indiquent la période à laquelle les conditions s’appliquent. Les fiches restent consultables après cette date. L’éditeur met à jour le texte et les invitations manuellement lorsqu’il dispose de nouvelles conditions. Pour signaler un écart, indiquez la fiche, la date, le pays et le règlement concerné. Gardez vos références de transaction et vos coordonnées bancaires confidentielles." },
    ],
  },
  "transparence-commerciale": {
    title: "Transparence commerciale", description: "À qui appartiennent les invitations et comment les avantages éventuels sont indiqués sur CodeParrainage.", index: true,
    sections: [
      { heading: "Les invitations de l’éditeur", body: "Les codes et liens sélectionnés pour ce site appartiennent à l’éditeur. L’utilisation d’une invitation peut lui donner droit à une récompense selon les règles du programme. Ce lien commercial est indiqué à proximité de l’invitation." },
      { heading: "L’avantage de la personne invitée", body: "La fiche décrit l’avantage destiné au filleul et ses conditions. La prime éventuellement versée au parrain est présentée séparément. Les conditions du fournisseur restent la référence avant toute inscription." },
    ],
  },
  confidentialite: {
    title: "Confidentialité", description: "Fonctionnement de la recherche locale, de la préférence de pays et des liens vers les fournisseurs.", index: true,
    sections: [
      { heading: "Recherche et préférence de résidence", body: "La recherche s’effectue dans le navigateur, à partir du catalogue du site. Le formulaire envoie les mots saisis dans l’adresse de la page de résultats. Cette adresse est transmise à l’hébergeur lors du chargement et peut figurer dans l’historique de votre navigateur. Le pays choisi est conservé dans le stockage de session de cet onglet. Vous pouvez effacer ce choix en sélectionnant « Tous les pays »." },
      { heading: "Navigation sur le site", body: "CodeParrainage fonctionne sans compte utilisateur, géolocalisation automatique ni traceur publicitaire. Comme pour toute requête web, le serveur d’hébergement reçoit les informations techniques nécessaires à la fourniture de la page." },
      { heading: "Visiter un fournisseur", body: "Lorsque vous ouvrez un lien vers un fournisseur, vous quittez CodeParrainage. Un lien de parrainage peut transmettre à ce service un identifiant permettant de rattacher votre demande à l’invitation de l’éditeur. Le service de destination applique sa propre politique de confidentialité." },
    ],
  },
  "mentions-legales": {
    title: "Mentions légales", description: "Informations sur l’éditeur de CodeParrainage.co et son hébergement.", index: Boolean(publisher.name && publisher.address && publisher.director && publisher.email && publisher.hostName && publisher.hostAddress && publisher.hostPhone),
    sections: [
      { heading: "Éditeur", body: [publisher.name, publisher.address, publisher.registration, publisher.director && "Responsable de publication · " + publisher.director].filter(Boolean).join(" · ") || "Les coordonnées légales de l’éditeur seront précisées avant l’ouverture publique du site." },
      { heading: "Hébergement", body: [publisher.hostName, publisher.hostAddress, publisher.hostPhone].filter(Boolean).join(" · ") || "Les coordonnées de l’hébergeur seront ajoutées après confirmation de l’hébergement de production." },
    ],
  },
  contact: {
    title: "Contacter la rédaction", description: "Joindre l’éditeur au sujet d’une fiche ou d’une information publiée sur CodeParrainage.co.", index: Boolean(publisher.email),
    sections: [
      { heading: "Une question sur une fiche ?", body: "Indiquez l’adresse de la page, le point à vérifier et, si possible, le lien vers les conditions officielles. Gardez vos identifiants et références de transaction confidentiels." },
      { heading: "Coordonnées", body: publisher.email ? "Écrivez à la rédaction à l’adresse ci-dessous." : "L’adresse de contact sera indiquée avant l’ouverture publique du site." },
    ],
  },
};
export const isInfo = (slug: string): slug is keyof typeof info => Object.hasOwn(info, slug);
