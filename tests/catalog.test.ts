import test from "node:test";
import assert from "node:assert/strict";
import { validateOffers, type ReferralOffer } from "@/lib/schemas";
import { statusOf, offerCardData, getOffers } from "@/lib/offers";
import { findEntries, type SearchEntry } from "@/lib/search";
import sitemap from "@/app/sitemap";
import { GET as llms } from "@/app/llms.txt/route";
import { sendwave } from "@/content/offers/sendwave";

test("L’invitation Sendwave France distingue les deux crédits et le minimum selon le trajet", async () => {
  const [offer] = validateOffers([sendwave]);
  assert.equal(offer.referralCode, "I4H9G");
  assert.equal(offer.verifiedAt, "2026-12-13");
  assert.deepEqual(offer.sendingCountries, ["FR"]);
  assert.equal(offer.currency, "EUR");
  assert.match(offer.benefitToInvitee!, /20 € de crédit.*premier transfert éligible/);
  assert.match(offer.benefitToReferrer!, /20 €.*prochain envoi.*livraison/);
  assert.equal(offer.minimumTransfer, undefined);
  assert.equal(offer.expiresAt, undefined);
  assert.doesNotMatch(JSON.stringify(offer), /50\s*(?:€|EUR)|bonusfoundry/i);
  assert.match(offer.editorial!.minimumNote!, /peut fixer un minimum selon le pays d’envoi et la destination/);
  const terms = "https://www.sendwave.com/fr/terms-and-conditions/";
  assert.equal(offer.officialUrl, terms + "referral-program");
  assert.ok(offer.sources.some(s => s.url === terms + "promo-code-promotion"));
  assert.ok(offer.sources.every(s => new URL(s.url).hostname === "www.sendwave.com"));
  const directory = await llms().text();
  assert.ok(directory.split("\n").some(line => line.startsWith("- [Sendwave]") && line.endsWith(offer.bonusSummary)));
});

// Jeu d’essai isolé du catalogue public.
const fixture: ReferralOffer = {
  id: "test-a", brandId: "marque-test", slug: "code-parrainage-marque-test", brandName: "Marque de test",
  title: "Une fiche de test", description: "Description de test", category: "transfert-argent", publication: "draft",
  status: "active", referralCode: "TEST", referralUrl: "https://example.org/invitation",
  officialUrl: "https://example.org/conditions", benefitToInvitee: "Avantage de test", bonusSummary: "Résumé de test",
  eligibilityCountries: ["BE"], sendingCountries: ["FR"], receivingCountries: ["MA"], conditions: ["Condition de test"],
  sources: [{ label: "Document de test", url: "https://example.org/conditions", checkedAt: "2024-01-02" }],
  verifiedAt: "2024-01-02", updatedAt: "2024-01-03", ownerConfirmation: "Note de test", publicSharingEvidence: "Preuve de test",
};
test("Une offre active exige une invitation autorisée, une vérification datée et la source officielle", () => {
  assert.equal(validateOffers([fixture]).length, 1);
  const invalid: Partial<ReferralOffer>[] = [
    { verifiedAt: undefined }, { sources: [] }, { publicSharingEvidence: undefined }, { ownerConfirmation: "" },
    { benefitToInvitee: "" }, { conditions: [] }, { referralCode: undefined, referralUrl: undefined },
    { sources: [{ ...fixture.sources[0], checkedAt: "2024-01-01" }] }, { eligibilityCountries: [] },
    { officialUrl: "https://www.bonusfoundry.com/offre", sources: [{ ...fixture.sources[0], url: "https://www.bonusfoundry.com/offre" }] },
  ];
  for (const fields of invalid) assert.throws(() => validateOffers([{ ...fixture, ...fields }]));
});
test("Une invitation publiée exige une preuve de diffusion même après expiration", () => {
  for (const status of ["expired", "unconfirmed"] as const) {
    const published = { ...fixture, status, publication: "published" as const };
    assert.equal(validateOffers([published]).length, 1);
    assert.throws(() => validateOffers([{ ...published, publicSharingEvidence: undefined }]));
  }
});
test("La validation refuse les collisions, URL douteuses, dates et pays invalides", () => {
  for (const fields of [{ id: "unique" }, { slug: "code-parrainage-autre" }]) {
    assert.throws(() => validateOffers([fixture, { ...fixture, ...fields }]));
  }
  const invalid = [{ slug: "annonces" }, { slug: "transfert-argent" }, { category: "banques" as const }, { referralUrl: "javascript:test" },
    { officialUrl: "http://example.org" }, { referralUrl: "https://a:b@example.org/path" }, { verifiedAt: "2024-02-30" },
    { expiresAt: "2023-01-01" }, { updatedAt: "2100-01-01" }, { eligibilityCountries: ["ZZ"] }, { sendingCountries: ["MA", "MA"] }];
  for (const fields of invalid) assert.throws(() => validateOffers([{ ...fixture, ...fields }]));
});
test("La date de fin conserve le statut éditorial et le résumé public exclut les éléments privés", () => {
  assert.equal(statusOf({ ...fixture, expiresAt: "2024-05-01" }), "active");
  assert.equal(statusOf({ ...fixture, expiresAt: "2024-05-01", status: "expired" }), "expired");
  const data = offerCardData(fixture);
  assert.equal("ownerConfirmation" in data, false);
  assert.equal("referralCode" in data, false);
});
test("Recherche insensible aux accents, filtrage sur la résidence exclusivement", () => {
  const entries: SearchEntry[] = [
    { href: "/a", title: "Établissement test", description: "Envoi", kind: "Offre", eligibleResidences: ["BE"] },
    { href: "/b", title: "Guide", description: "Comparer les établissements", kind: "Guide" },
  ];
  assert.equal(findEntries(entries, "Etablissement", "BE").length, 2);
  assert.deepEqual(findEntries(entries, "etablissement", "MA").map(e => e.href), ["/b"]);
  assert.equal(findEntries(entries, "introuvable").length, 0);
});
test("Sitemap canonique, unique et sans recherche, chemins réservés ni fixture", () => {
  const urls = sitemap().map(entry => entry.url);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.every(url => url.startsWith("https://codeparrainage.co/") && !/[?#]/.test(url)));
  assert.ok(!urls.some(url => /recherche|annonces|marque-test/.test(url)));
});

test("Les échéances bancaires conservent les résumés et les URL publiées", async t => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-12-07T22:00:00Z") });
  const snapshot = async () => ({
    offers: getOffers().map(offerCardData),
    sitemap: sitemap(),
    directory: await llms().text(),
  });
  const before = await snapshot();
  t.mock.timers.setTime(Date.parse("2027-01-05T16:00:00Z"));
  assert.deepEqual(await snapshot(), before);
  for (const path of ["/parrainage-bnp-paribas", "/parrainage-boursobank"]) {
    assert.ok(before.sitemap.some(entry => new URL(entry.url).pathname === path));
    assert.ok(before.directory.includes("https://codeparrainage.co" + path));
  }
});
