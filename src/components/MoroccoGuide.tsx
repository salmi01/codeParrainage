import Link from "next/link";
import Markdown from "react-markdown";
import { connection } from "next/server";
import { moroccoGuide as guide } from "@/content/editorial";
import { moroccoSources } from "@/content/guides/morocco-sources";
import { articleUrl, readArticle } from "@/lib/content";
import { getOffers } from "@/lib/offers";
import { siteName, siteUrl } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { PageFrame } from "./PageFrame";
import { GuideDate, MoroccoBonusTable, ServiceTable } from "./MoroccoGuideTables";
import styles from "./MoroccoGuide.module.css";

function anchor(title: string) {
  return title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

export async function MoroccoGuide() {
  // Les invitations datées sont masquées dès leur expiration, même entre deux builds.
  await connection();
  const offers = getOffers().filter(offer => guide.relatedOfferIds.includes(offer.id));
  const body = readArticle(guide);
  const headings = [...body.matchAll(/^## (.+)$/gm)].map(([, title]) => ({ id: anchor(title), title }));
  const refs = [
    ...Object.entries(moroccoSources),
    ...offers.flatMap(offer => [[`fiche-${offer.id}`, "/" + offer.slug], [`regles-${offer.id}`, offer.officialUrl]]),
  ].map(([key, url]) => `[${key}]: ${url}`).join("\n");
  const toc = [{ id: "comparatif", title: "Comparatif des applications" }, { id: "codes", title: "Codes et bonus du premier transfert" }, ...headings];
  const path = articleUrl(guide);
  return <PageFrame title={guide.title} intro={guide.intro} crumbs={[{ label: "Guides", href: "/guides" }, { label: "Envoyer de l’argent au Maroc", href: path }]}>
    <article className={styles.guide}>
      <p className="byline">Rédaction {siteName} · Publication le <GuideDate date={guide.publishedAt}/> · Mise à jour le <GuideDate date={guide.updatedAt}/><br/>
        Vérification des sources publiques le <GuideDate date={guide.sourcesCheckedAt}/></p>
      <nav aria-label="Sommaire du guide" className={styles.toc}><strong>Dans ce guide</strong>
        <ul>{toc.map(item => <li key={item.id}><a href={"#" + item.id}>{item.title}</a></li>)}</ul>
      </nav>
      <section className="prose" id="comparatif"><h2>Comparatif des applications pour envoyer de l’argent au Maroc</h2>
        <p>Choisissez d’abord la colonne « Réception au Maroc ». Parmi les services compatibles, départagez les devis en fonction des dirhams remis, du délai annoncé et de la distance jusqu’au guichet. Les quatre services ci-dessous ont une fiche sur le site.</p>
        <p className="fine-print">{siteName} peut recevoir une récompense si vous utilisez une invitation et remplissez ses conditions. <Link href="/transparence-commerciale">Transparence commerciale</Link></p>
        <ServiceTable offers={offers}/>
      </section>
      <section className="prose" id="codes"><h2>Codes promo et bonus pour un premier transfert au Maroc</h2>
        <p>Un code personnel rattache votre inscription à un parrain. Un code promo public dépend d’une campagne, tandis qu’un lien affilié peut rémunérer le site qui vous oriente. Vérifiez le trajet et l’avantage affichés dans votre application avant de compter un bonus dans votre budget.</p>
        <MoroccoBonusTable offers={offers}/>
        <p>Ces dates correspondent aux preuves citées sur les fiches. Si la fiche ne donne aucune échéance, contrôlez l’offre au moment de l’envoi. Si vous êtes déjà client, comparez les devis au tarif habituel.</p>
      </section>
      <div className="reading prose">
        <Markdown components={{ h2: ({ children }) => <h2 id={anchor(String(children))}>{children}</h2> }}>{body + "\n\n" + refs}</Markdown>
      </div>
    </article>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: guide.title,
      description: guide.description, url: siteUrl + path, mainEntityOfPage: siteUrl + path, inLanguage: "fr",
      datePublished: guide.publishedAt, dateModified: guide.updatedAt, image: siteUrl + "/images/carnet-parrainage.webp",
      author: { "@type": "Organization", name: siteName, url: siteUrl }, publisher: { "@type": "Organization", name: siteName, "@id": siteUrl + "/#organisation" },
      citation: Object.values(moroccoSources) }}/>
  </PageFrame>;
}
