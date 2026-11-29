export interface Article {
  kind: "guides" | "comparatifs" | "pays";
  slug: string;
  title: string;
  description: string;
  seoTitle?: string;
  intro?: string;
  publishedAt?: string;
  sourcesCheckedAt?: string;
  updatedAt: string;
  country?: string;
  relatedOfferIds: string[];
}

export const moroccoGuide = {
  kind: "guides", slug: "envoyer-argent-maroc",
  title: "Comment envoyer de l’argent au Maroc ? Comparatif des applications",
  seoTitle: "Envoyer de l’argent au Maroc : comparatif et codes promo",
  description: "Comparez Ria, Sendwave, Taptap Send et ACE pour envoyer de l’argent au Maroc. Frais, taux euro-dirham, retrait, virement et codes de parrainage.",
  intro: "Demandez à votre proche comment il souhaite recevoir ses dirhams, puis vérifiez que ce mode est disponible depuis votre pays. Pour un même total débité, comparez les montants reçus en MAD chez Ria, Sendwave, Taptap Send et ACE Money Transfer. Pour un premier envoi, regardez ensuite si une invitation réduit le paiement ou donne un crédit pour plus tard.",
  publishedAt: "2026-11-29", updatedAt: "2026-11-29", sourcesCheckedAt: "2026-11-29",
  relatedOfferIds: ["ria", "sendwave", "taptap-send", "ace-money-transfer"],
} satisfies Article;

// Un fichier Markdown de même slug accompagne chaque entrée publiée.
export const articles: Article[] = [
  moroccoGuide,
  {
    kind: "guides", slug: "comment-utiliser-code-parrainage",
    title: "Comment utiliser un code de parrainage ?",
    description: "Du choix de l’offre à la saisie du code, les étapes à suivre avant de valider une inscription.",
    updatedAt: "2026-11-22", relatedOfferIds: [],
  },
  {
    kind: "guides", slug: "comprendre-eligibilite-pays",
    title: "Quel pays compte pour mon offre ?",
    description: "Distinguer le pays de résidence, le pays d’envoi et la destination d’un transfert.",
    updatedAt: "2026-11-22", relatedOfferIds: [],
  },
];
