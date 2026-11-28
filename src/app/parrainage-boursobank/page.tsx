import Image from "next/image";
import { OfferArticle } from "@/components/OfferArticle";
import { FAQSection } from "@/components/OfferPage";
import { JsonLd } from "@/components/JsonLd";
import { boursoPresentation, boursobank, cardPeriods, deposits, observation, withoutMobility } from "@/content/offers/boursobank";
import { statusOf } from "@/lib/offers";
import { pageMeta, siteUrl } from "@/lib/seo";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";
const category = { label: "Banques", href: "/banques" };
const path = "/" + boursobank.slug;

export function generateMetadata() {
  const offer = boursoPresentation(statusOf(boursobank));
  return pageMeta(offer.editorial.seoTitle, offer.description, path, offer.status === "active", true);
}

function CampaignDetails() {
  const proofs = [
    { name: "offre-filleul", width: 1080, height: 1035, caption: "Offre affichée au filleul dans l’application",
      alt: `Écran BoursoBank distinguant le plafond de ${withoutMobility} € pour le compte et la prime supplémentaire de mobilité EasyMove.` },
    { name: "conditions-extrait", width: 540, height: 1310, caption: "Extrait des conditions affichées dans l’application",
      alt: "Extrait du règlement précisant le compte individuel, les délais et les trois paliers du premier versement." },
  ];
  return <>
    <section id="paliers" className={styles.section}>
      <h2>Premier versement et utilisation de la carte</h2>
      <p>Le premier versement alimente votre compte. La banque calcule la prime de dépôt sur ce premier montant, versé à l’ouverture ou dans les 30 jours suivants.</p>
      <table><caption>Prime du filleul selon le premier versement</caption>
        <thead><tr><th scope="col">Montant déposé</th><th scope="col">Prime reçue</th></tr></thead>
        <tbody>{deposits.map(tier => <tr key={tier.minimum}>
          <th scope="row">{tier.maximum === null ? `À partir de ${tier.minimum} €` : `De ${tier.minimum} à ${tier.maximum} €`}</th><td>{tier.reward} €</td>
        </tr>)}</tbody>
      </table>
      <table><caption>Prime du filleul pour un paiement ou un retrait par période</caption>
        <thead><tr><th scope="col">Jours après l’ouverture effective</th><th scope="col">Prime carte</th></tr></thead>
        <tbody>{cardPeriods.map(period => <tr key={period.firstDay}>
          <th scope="row">Du jour {period.firstDay} au jour {period.lastDay}</th><td>{period.reward} €</td>
        </tr>)}</tbody>
      </table>
      <p>Ces paliers figurent dans les <a href={boursobank.officialUrl}>conditions de parrainage BoursoBank</a> consultées le {observation}.</p>
    </section>
    <section id="captures" className={styles.section}>
      <h2>L’offre dans l’application BoursoBank</h2>
      <p>Offre observée le {observation}. La seconde capture reproduit un extrait des conditions. Ouvrez une image pour la lire en grand.</p>
      <div className={styles.gallery}>{proofs.map(proof => {
        const src = "/images/boursobank/" + proof.name + ".webp";
        return <figure key={src}><a href={src} aria-label={"Agrandir : " + proof.caption}>
          <Image src={src} width={proof.width} height={proof.height} alt={proof.alt} loading="lazy" sizes="(max-width: 650px) 92vw, 390px" />
        </a><figcaption>{proof.caption} · {observation}</figcaption></figure>;
      })}</div>
    </section>
  </>;
}

export default function Page() {
  const view = boursoPresentation(statusOf(boursobank));
  const archived = view.status !== "active";
  return <div className={styles.page}><OfferArticle offer={view} edition={view.editorial} category={category}
    proof={<CampaignDetails/>} invitationLabel="Profiter du parrainage BoursoBank"
    bodyOverride={archived ? "## Vous avez ouvert un compte pendant cette campagne ?\n\nLes tableaux et les captures décrivent les conditions de l’invitation de novembre 2026. Pour un dossier déjà ouvert, conservez le règlement reçu lors de la demande. Pour une nouvelle ouverture, consultez la campagne actuellement présentée par la banque." : undefined}>
    <FAQSection items={view.faq}/>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": siteUrl + path,
      url: siteUrl + path, name: view.title, description: view.description, inLanguage: "fr",
      dateModified: view.updatedAt, publisher: { "@id": siteUrl + "/#organisation" } }}/>
  </OfferArticle></div>;
}
