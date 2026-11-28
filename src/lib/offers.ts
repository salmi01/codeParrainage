import { offers } from "@/content/offers";
import { validateOffers, type ReferralOffer } from "./schemas";

const catalog = validateOffers(offers).filter(offer => offer.publication === "published");

export function statusOf(offer: ReferralOffer, at?: string | Date) {
  if (offer.expiresAtInstant) {
    const now = at === undefined ? Date.now() : new Date(at).getTime();
    return now >= Date.parse(offer.expiresAtInstant) ? "expired" : offer.status;
  }
  if (!offer.expiresAt) return offer.status;
  const today = typeof at === "string" && at.length === 10 ? at :
    new Intl.DateTimeFormat("sv-SE", { timeZone: offer.expiryTimeZone ?? "UTC" }).format(at ? new Date(at) : new Date());
  return offer.expiresAt < today ? "expired" : offer.status;
}

export const getOffers = () => catalog;
export const getOfferBySlug = (slug: string) => catalog.find(offer => offer.slug === slug);
export const getOffersByCountry = (code: string) =>
  catalog.filter(offer => statusOf(offer) === "active" && offer.eligibilityCountries.includes(code));
export const getOffersByCategory = (category: string) => catalog.filter(offer => offer.category === category);

export function offerCardData(offer: ReferralOffer) {
  const status = statusOf(offer);
  return { slug: offer.slug, title: offer.editorial?.shortTitle ?? offer.brandName, description: status === "active" ? offer.bonusSummary : offer.description,
    status, eligibilityCountries: offer.eligibilityCountries };
}
export type OfferCardData = ReturnType<typeof offerCardData>;
