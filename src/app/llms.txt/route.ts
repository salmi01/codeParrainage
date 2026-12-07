import { getOffers, hasIndexablePage, offerCardData, statusOf } from "@/lib/offers";
import { siteUrl } from "@/lib/seo";
import { info } from "@/lib/info";
import { articleUrl, getArticles } from "@/lib/content";

export const dynamic = "force-dynamic";

function link(title: string, path: string, description: string) {
  return `- [${title}](${siteUrl}${path}): ${description}`;
}

export function GET() {
  const offers = getOffers().filter(hasIndexablePage);
  const lines = [
    "# CodeParrainage.co",
    "",
    "> Annuaire éditorial francophone de codes et de liens de parrainage. Chaque fiche précise l’avantage du filleul et les conditions documentées. L’éligibilité dépend notamment du pays et de la période. Consultez les règles du fournisseur avant de vous inscrire.",
    "",
    "## Découvrir le site",
    "",
    link("Accueil", "/", "Accès aux catégories et aux guides de parrainage."),
  ];
  if (offers.some(offer => offer.category === "transfert-argent")) {
    lines.push(link("Transfert d’argent", "/transfert-argent", "Parrainages des services de transfert international et critères à vérifier avant un premier envoi."));
  }
  if (offers.some(offer => offer.category === "banques")) lines.push(link("Banques", "/banques", "Primes de premier compte et archives des campagnes documentées."));
  if (offers.some(o => statusOf(o) === "active") || getArticles("pays").length) lines.push(link("Pays de résidence", "/pays", "Choisir une résidence dont l’éligibilité est documentée."));
  if (offers.length) {
    lines.push("", "## Fiches et campagnes documentées", "",
      ...offers.map(offer => link(offer.brandName, "/" + offer.slug, offerCardData(offer).description)));
  }
  lines.push("", "## Guides et méthode", "",
    link("Guides du parrainage", "/guides", "Utilisation des invitations et distinction entre résidence, pays d’envoi et destination."),
    ...getArticles("guides").map(guide => link(guide.title, articleUrl(guide), guide.description)));
  if (info.methode.index) {
    lines.push(link(info.methode.title, "/methode", "Sources, rôle de l’éditeur et vérification des conditions auprès des fournisseurs."));
  }
  for (const [slug, page] of Object.entries(info)) {
    if (page.index && slug !== "methode") lines.push(link(page.title, "/" + slug, page.description));
  }
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
