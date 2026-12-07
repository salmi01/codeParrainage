import styles from "./MoroccoGuide.module.css";
import Link from "next/link";
import { PageFrame } from "./PageFrame";
import { OfferList } from "./OfferCards";
import { getOffersByCategory, offerCardData, hasIndexablePage } from "@/lib/offers";
import { sections } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import { moroccoGuide } from "@/content/editorial";
import { articleUrl } from "@/lib/content";

const copy = {
  "transfert-argent": { title: "Applications et offres de parrainage pour les transferts d’argent", heading: "Quel service retenir pour un premier envoi ?",
    body: "Comparez les applications selon votre pays de départ, la réception souhaitée et le moment où vous utiliserez le bonus.", guide: "/guides/comprendre-eligibilite-pays", link: "Comprendre les critères géographiques" },
  banques: { title: "Parrainage bancaire", heading: "Avant d’ouvrir un compte",
    body: "Repérez le type de compte concerné, le bénéficiaire de la prime et les étapes à accomplir. Relisez les conditions sur le premier versement, l’utilisation de la carte ou la durée de détention lorsqu’elles sont prévues.", guide: "/guides/comment-utiliser-code-parrainage", link: "Comprendre le parcours de parrainage" },
};
type Category = keyof typeof copy;
export function categoryMeta(slug: Category) {
  return pageMeta(copy[slug].title, copy[slug].body, "/" + slug, getOffersByCategory(slug).some(hasIndexablePage));
}
export function CategoryPage({ slug }: { slug: Category }) {
  const s = sections.find(s => s.slug === slug)!;
  const c = copy[slug];
  return <PageFrame title={c.title} intro={slug === "transfert-argent" ? c.body : s.description} crumbs={[{ label: s.title, href: "/" + slug }]}>
    <section className={slug === "transfert-argent" ? styles.guide : undefined}><h2>{slug === "transfert-argent" ? "Comparer les applications" : "Les offres de la catégorie"}</h2><OfferList compareTransfers={slug === "transfert-argent"} entries={getOffersByCategory(slug).map(offerCardData)}/></section>
    <div className="reading prose"><h2>{c.heading}</h2>{slug === "transfert-argent" ? <>
        <p>Commencez par le besoin du bénéficiaire. Pour un retrait, demandez quelle agence il peut rejoindre. Pour un portefeuille, vérifiez l’opérateur et le numéro enregistré. Pour un dépôt, demandez le nom de la banque et la devise du compte. Une carte utilisée pour payer en France ne dit rien sur ces trois possibilités à destination.</p>
        <p>Dans les applications compatibles, fixez le même budget, frais inclus. Comparez la somme que le proche recevra dans sa devise. Pour un envoi unique, un crédit disponible seulement après paiement peut rester inutilisé. Pour des envois réguliers, refaites le devis sans offre de bienvenue.</p>
        <p>Les fiches indiquent les sources et la date de chaque observation. Choisir une résidence limite la liste aux offres dont cette résidence est documentée. Une destination desservie ne suffit pas à établir le droit à la prime.</p>
      </> : <p>{c.body}</p>}<Link href={c.guide}>{c.link}</Link>
      {slug === "transfert-argent" && <p className="byline">Dernière mise à jour du contenu le <time dateTime="2026-12-07">7 décembre 2026</time>. Les dates de vérification figurent sur chaque fiche.</p>}
      {slug === "transfert-argent" && <p>Votre proche souhaite recevoir des dirhams ? <Link href={articleUrl(moroccoGuide)}>Comparer les applications pour envoyer de l’argent au Maroc</Link>.</p>}
    </div>
  </PageFrame>;
}
