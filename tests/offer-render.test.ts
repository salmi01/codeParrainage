import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { OfferPage } from "@/components/OfferPage";
import { MoroccoBonusTable } from "@/components/MoroccoGuideTables";
import { getOffers } from "@/lib/offers";
import type { ReferralOffer } from "@/lib/schemas";

const sample: ReferralOffer = {
  id: "demo", brandId: "demo", brandName: "Exemple", category: "transfert-argent", slug: "code-parrainage-demo",
  title: "Offre de test", description: "Notice", bonusSummary: "Résumé", benefitToInvitee: "Avantage du filleul",
  benefitToReferrer: "Avantage du parrain", referralCode: "COPIE-TEST", referralUrl: "https://example.org/invite",
  officialUrl: "https://example.org/terms", eligibilityCountries: ["BE"], sendingCountries: ["FR"], receivingCountries: ["MA"],
  conditions: ["Première inscription"], sources: [{ label: "Règles", url: "https://example.org/terms", checkedAt: "2024-01-02" }],
  updatedAt: "2024-01-02", verifiedAt: "2024-01-02", status: "active", publication: "draft",
};
const html = (offer: ReferralOffer) => renderToStaticMarkup(createElement(OfferPage, { offer }));
test("Guide Maroc · une modification du catalogue se répercute et une invitation expirée disparaît", () => {
  const original = getOffers().find(offer => offer.id === "sendwave")!;
  const changed = { ...original, referralCode: "CODE-LOCAL", benefitToInvitee: "Crédit local du filleul", minimumTransfer: "73" };
  const table = (offer: ReferralOffer) => renderToStaticMarkup(createElement(MoroccoBonusTable, { offers: [offer] }));
  const active = table(changed);
  for (const value of ["CODE-LOCAL", "Crédit local du filleul", "73", "/" + changed.slug]) assert.ok(active.includes(value), value);
  assert.ok(!active.includes(original.referralCode!));
  for (const inactive of [{ ...changed, expiresAt: "2024-01-01" }, { ...changed, status: "unconfirmed" as const }]) {
    const rendered = table(inactive);
    assert.doesNotMatch(rendered, /CODE-LOCAL|Crédit local du filleul|Copier le code/);
    assert.ok(rendered.includes("/" + changed.slug));
  }
  const ria = getOffers().find(offer => offer.id === "ria")!;
  const riaRow = table(ria);
  assert.ok(riaRow.includes(`<code>${ria.referralCode}</code>`));
  assert.ok(riaRow.includes(`aria-label="Copier le code de ${ria.brandName}"`));
});
test("La fiche présente les bénéficiaires, trois portées géographiques et la source officielle", () => {
  const page = html(sample);
  for (const value of ["Avantage du filleul", "Avantage du parrain", "COPIE-TEST", "Belgique", "France", "Maroc",
    "Première inscription", "https://example.org/terms", "sponsored nofollow noopener", "Copier"]) assert.ok(page.includes(value), value);
  assert.doesNotMatch(page, /href="https:\/\/example.org\/terms"[^>]+sponsored/);
});
test("Une fiche expirée ou non confirmée conserve ses invitations et indique son statut", () => {
  for (const status of ["unconfirmed", "expired"] as const) {
    const page = html({ ...sample, status });
    assert.ok(page.includes("COPIE-TEST") && page.includes("Copier"));
    assert.ok(page.includes('href="https://example.org/invite"'));
    assert.ok(page.includes(status === "expired" ? "Cette offre a pris fin" : "Les conditions restent à confirmer"));
  }
});
