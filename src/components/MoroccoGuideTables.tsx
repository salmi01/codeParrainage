import Link from "next/link";
import { moroccoRoutes, moroccoSources } from "@/content/guides/morocco-sources";
import { statusOf } from "@/lib/offers";
import { statusLabels } from "@/lib/offer-status";
import type { ReferralOffer } from "@/lib/schemas";

import { CopyReferralCode } from "./ReferralCodeBox";

const formatDate = new Intl.DateTimeFormat("fr", { dateStyle: "long", timeZone: "UTC" });
export function GuideDate({ date }: { date: string }) {
  return <time dateTime={date}>{formatDate.format(new Date(date))}</time>;
}

function OfferLink({ offer }: { offer: ReferralOffer }) {
  const label = statusOf(offer) === "active" && offer.referralCode ? "Voir le code de parrainage" : "Voir la fiche";
  return <Link href={"/" + offer.slug}>{label} {offer.brandName}</Link>;
}

function SectionTable({ caption, headings, children }: {
  caption: string; headings: string[]; children: React.ReactNode;
}) {
  return <>
    <small data-scroll-hint="">Faites défiler le tableau horizontalement pour lire toutes les colonnes.</small>
    <div data-guide-table="" role="region" aria-label={caption} tabIndex={0}>
    <table><caption>{caption}</caption><thead><tr>
      {headings.map(label => <th key={label} scope="col">{label}</th>)}
    </tr></thead><tbody>{children}</tbody></table>
    </div>
  </>;
}

export function ServiceTable({ offers }: { offers: ReferralOffer[] }) {
  return <SectionTable caption="Envoi depuis la France · réception en dirhams marocains"
    headings={["Application", "Réception au Maroc", "Frais et taux EUR/MAD", "Délai indicatif", "Quand la choisir"]}>
    {offers.map(offer => {
      const route = moroccoRoutes[offer.id];
      return <tr key={offer.id}>
        <th scope="row">{offer.brandName}</th>
        <td>{route.reception} <a href={moroccoSources[route.source]}>Options chez {offer.brandName}</a></td>
        <td>{route.fees}</td><td>{route.timing}</td>
        <td>{route.use} <OfferLink offer={offer}/></td>
      </tr>;
    })}
  </SectionTable>;
}

export function MoroccoBonusTable({ offers }: { offers: ReferralOffer[] }) {
  return <SectionTable caption="Invitations personnelles · vérifier le trajet et le lien avec le parrain"
    headings={["Application", "Avantage du filleul et seuil", "Code personnel", "Conditions d’utilisation", "Date de la fiche ou de la preuve"]}>
    {offers.map(offer => {
      const status = statusOf(offer);
      const route = moroccoRoutes[offer.id];
      const minimum = offer.minimumTransfer && offer.currency && Number.isFinite(Number(offer.minimumTransfer))
        ? new Intl.NumberFormat("fr", { style: "currency", currency: offer.currency, minimumFractionDigits: 0 }).format(Number(offer.minimumTransfer))
        : offer.minimumTransfer;
      return <tr key={offer.id}>
        <th scope="row">{offer.brandName}</th>
        {status === "active" ? <>
          <td><strong>{offer.benefitToInvitee}</strong><p>{minimum ? `Au moins ${minimum} en un seul envoi.` : offer.editorial?.minimumNote ?? "Minimum à confirmer."}</p>
            {offer.expiresAt && <p>Fin de l’offre le <GuideDate date={offer.expiresAt}/>.</p>}
          </td>
          <td>
            {route.codeForMorocco && offer.referralCode ? <CopyReferralCode code={offer.referralCode} brand={offer.brandName}/> : "Éligibilité de l’invitation à vérifier sur ce trajet."}
            <OfferLink offer={offer}/>
          </td>
          <td><strong>{offer.editorial?.market}</strong><p>{route.invitation}</p><a href={route.invitationSource ? moroccoSources[route.invitationSource] : offer.officialUrl}>Règles de {offer.brandName}</a></td>
        </> : <td colSpan={3}>{statusLabels[status]}. {route.invitation} <OfferLink offer={offer}/></td>}
        <td>{route.evidenceLabel}<br/>
          {offer.verifiedAt ? <GuideDate date={offer.verifiedAt}/> : "Date inconnue"}
        </td>
      </tr>;
    })}
  </SectionTable>;
}
