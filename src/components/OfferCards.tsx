"use client";

import Link from "next/link";
import { useCountry } from "./Country";
import { countryName } from "@/lib/countries";
import type { OfferCardData } from "@/lib/offers";
import { statusLabels } from "@/lib/offer-status";
import { Ticket } from "lucide-react";

export function OfferCard({ offer }: { offer: OfferCardData }) {
  return <Link href={"/" + offer.slug} className="offer-card"><small>{statusLabels[offer.status]}</small>
    <h3>{offer.title}</h3><p>{offer.description}</p></Link>;
}

const transferUse: Record<string, string> = {
  "code-parrainage-ria": "Pour réduire le débit du premier envoi depuis la France. Vérifiez la remise sur le récapitulatif et le lien personnel exigé avec le parrain.",
  "code-parrainage-sendwave": "Pour appliquer un crédit au premier envoi. Vérifiez les deux pays du trajet et saisissez le code avant la première transaction.",
  "code-parrainage-taptap-send": "Pour augmenter les fonds remis au destinataire avec un solde de récompenses. Contrôlez le mode de réception, notamment pour un portefeuille.",
  "code-parrainage-ace-money-transfer": "Pour des envois successifs. L’invitation se rattache au compte dès l’inscription et le crédit ACE Wallet s’emploie sur une opération ultérieure.",
};

export function OfferList({ entries, compareTransfers = false, empty = "Les premières fiches seront ajoutées après vérification des conditions officielles.", filter = true }: {
  entries: OfferCardData[]; empty?: string; filter?: boolean; compareTransfers?: boolean;
}) {
  const { code, clear } = useCountry();
  const visible = filter && code ? entries.filter(o => o.status === "active" && o.eligibilityCountries.includes(code)) : entries;
  return <>
    {filter && code && <div className="filter-summary">Résidence · {countryName(code)} <button onClick={clear}>Voir tous les pays</button></div>}
    {compareTransfers && visible.length > 0 && <div>
      <div data-guide-table="" tabIndex={0} role="region" aria-label="Comparaison des avantages de transfert">
        <table><caption>Premier envoi ou crédit pour la suite</caption>
          <thead><tr><th scope="col">Application</th><th scope="col">Résidence documentée pour le parrainage</th><th scope="col">Quand l’envisager</th></tr></thead>
          <tbody>{visible.map(o => <tr key={o.slug}><th scope="row">{o.title}</th><td>{o.eligibilityCountries.map(countryName).join(", ") || "À confirmer selon l’offre"}</td><td>{transferUse[o.slug] ?? o.description}</td></tr>)}</tbody>
        </table>
      </div>
    </div>}
    {visible.length ? <div className="category-grid">{visible.map(o => <OfferCard key={o.slug} offer={o}/>)}</div> :
      <div className="empty-state"><Ticket size={25} aria-hidden/><div><h3>{code && filter ? "Éligibilité à confirmer" : "Aucune offre publiée pour le moment"}</h3>
        <p>{code && filter ? `Aucune offre vérifiée pour cette résidence. Vous pouvez aussi explorer les guides.` : empty}</p>
        <Link href="/guides">Consulter les guides</Link></div></div>}
  </>;
}
