import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PageFrame } from "@/components/PageFrame";
import { FAQSection, OfferPage } from "@/components/OfferPage";
import { OfferArticle } from "@/components/OfferArticle";
import { sections } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import { info, isInfo } from "@/lib/info";
import { getOffers, getOfferBySlug, hasIndexablePage } from "@/lib/offers";
import { publisher } from "@/content/publisher";
import styles from "./sendwave.module.css";

export const dynamicParams = false;
export const revalidate = 3600;
export const generateStaticParams = () => [...Object.keys(info), ...getOffers().map(o => o.slug)]
  .filter(slug => slug !== "parrainage-bnp-paribas" && slug !== "parrainage-boursobank").map(slug => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (isInfo(slug)) { const p = info[slug]; return pageMeta(p.title, p.description, "/" + slug, p.index); }
  const o = getOfferBySlug(slug);
  if (!o) notFound();
  return pageMeta(o.editorial?.seoTitle ?? o.title, o.description, "/" + slug, hasIndexablePage(o), Boolean(o.editorial));
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (isInfo(slug)) {
    const p = info[slug];
    return <PageFrame title={p.title} intro={p.description} crumbs={[{ label: p.title, href: "/" + slug }]}>
      <div className="reading prose">{p.sections.map(s => <section key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}
        {(slug === "contact" || slug === "mentions-legales") && publisher.email && <p><a href={"mailto:" + publisher.email}>{publisher.email}</a></p>}
        {slug === "methode" ? <>
          <p>Deux exemples de vérification figurent sur les fiches <Link href="/parrainage-bnp-paribas">BNP Paribas</Link> et <Link href="/code-parrainage-ace-money-transfer">ACE Wallet</Link>.</p>
          <p><Link href="/transparence-commerciale">Transparence commerciale</Link> · <Link href="/contact">Coordonnées de la rédaction</Link></p>
          <p className="byline">Dernière mise à jour du contenu le <time dateTime="2026-12-07">7 décembre 2026</time>.</p></> :
          <Link href="/methode">Découvrir notre méthode de vérification</Link>}
      </div>
    </PageFrame>;
  }
  const offer = getOfferBySlug(slug);
  if (!offer) notFound();
  const category = sections.find(s => s.slug === offer.category);
  if (offer.editorial && category) {
    const image = "/images/code-parrainage-sendwave.webp";
    const proof = offer.id === "sendwave" && <figure className={styles.proof}>
      <a href={image}>
        <Image src={image} width={728} height={1600} sizes="220px"
          alt="Invitation Sendwave avec le code I4H9G et 20 € pour le filleul à l’étape 2"/>
        <span>Agrandir la capture originale</span>
      </a>
      <figcaption>Invitation vérifiée le <time dateTime="2026-12-13">13 décembre 2026</time> sur le compte français de CodeParrainage.co, en euros.</figcaption>
    </figure>;
    return <OfferArticle offer={offer} edition={offer.editorial} category={{ label: category.title, href: "/" + category.slug }} proof={proof}>
      {offer.faq?.length ? <FAQSection items={offer.faq}/> : null}
    </OfferArticle>;
  }
  return <OfferPage offer={offer}/>;
}
