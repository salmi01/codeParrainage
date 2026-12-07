import Image from "next/image";
import { OfferArticle } from "@/components/OfferArticle";
import { FAQSection } from "@/components/OfferPage";
import { bnpCampaign, bnpParibas, bnpPresentation } from "@/content/offers/bnp-paribas";
import { statusOf } from "@/lib/offers";
import { pageMeta } from "@/lib/seo";
import styles from "./proof.module.css";

const category = { label: "Banques", href: "/banques" };

export function generateMetadata() {
  const offer = bnpPresentation(statusOf(bnpParibas));
  return pageMeta(offer.editorial.seoTitle, offer.description, "/" + offer.slug, true, true);
}

export default function Page() {
  const offer = bnpPresentation(statusOf(bnpParibas));
  const image = bnpCampaign.proofImage;
  const proof = <section id="capture">
    <h2>Archive de l’invitation de novembre</h2>
    <figure className={styles.proof}>
      <figcaption>Capture du 28 novembre 2026. Cette précédente invitation s’achevait le 3 décembre 2026.</figcaption>
      <a href={image.src} aria-label="Agrandir la capture de l’offre BNP Paribas">
        <Image src={image.src} width={image.width} height={image.height} sizes="(max-width: 480px) 90vw, 360px"
          alt={`Offre de parrainage BNP Paribas montrant jusqu’à ${bnpCampaign.inviteeRewardMax} euros pour le filleul, ${bnpCampaign.sponsorReward} euros pour le parrain et la date du 3 décembre 2026`}/>
      </a>
    </figure>
  </section>;
  return <OfferArticle offer={offer} edition={offer.editorial} category={category} proof={proof}>
    <FAQSection items={offer.faq}/>
  </OfferArticle>;
}
