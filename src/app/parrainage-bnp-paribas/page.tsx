import Image from "next/image";
import { OfferArticle } from "@/components/OfferArticle";
import { FAQSection } from "@/components/OfferPage";
import { bnpCampaign, bnpParibas, bnpPresentation, endDate, invitationLabel, observationDate } from "@/content/offers/bnp-paribas";
import { statusOf } from "@/lib/offers";
import { pageMeta } from "@/lib/seo";
import styles from "./proof.module.css";

// L’invitation a une échéance courte. La fiche et ses métadonnées utilisent la date du jour à Paris.
export const dynamic = "force-dynamic";
const category = { label: "Banques", href: "/banques" };

export function generateMetadata() {
  const offer = bnpPresentation(statusOf(bnpParibas));
  return pageMeta(offer.editorial.seoTitle, offer.description, "/" + offer.slug, offer.status === "active", true);
}

export default function Page() {
  const offer = bnpPresentation(statusOf(bnpParibas));
  const active = offer.status === "active";
  const image = bnpCampaign.proofImage;
  const proof = <section id="capture">
    <h2>Offre affichée dans mon compte BNP Paribas</h2>
    <figure className={styles.proof}>
      <figcaption>Capture consultée le {observationDate}. Offre annoncée jusqu’au {endDate}, sous conditions.</figcaption>
      <a href={image.src} aria-label="Agrandir la capture de l’offre BNP Paribas">
        <Image src={image.src} width={image.width} height={image.height} sizes="(max-width: 480px) 90vw, 360px"
          alt={`Offre de parrainage BNP Paribas montrant jusqu’à ${bnpCampaign.inviteeRewardMax} euros pour le filleul, ${bnpCampaign.sponsorReward} euros pour le parrain et la date du ${endDate}`}/>
      </a>
    </figure>
  </section>;
  return <OfferArticle offer={offer} edition={offer.editorial} category={category} proof={proof}
    invitationLabel={active ? invitationLabel : "Consulter l’ancienne invitation BNP Paribas"}
    bodyOverride={active ? undefined : "## Comment vérifier une nouvelle invitation ?\n\nAvant toute demande, consultez le règlement présenté par la banque dans le parcours filleul. Vérifiez ses dates, les produits concernés et les conditions de versement. Les montants reproduits dans le tableau et la capture décrivent l’invitation observée en novembre 2026."}>
    <FAQSection items={offer.faq}/>
  </OfferArticle>;
}
