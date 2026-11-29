import Link from "next/link";
import { articleUrl, getArticles } from "@/lib/content";

export function RelatedGuideLinks({ offerId }: { offerId: string }) {
  return getArticles("guides").filter(guide => guide.relatedOfferIds.includes(offerId)).map(guide =>
    <Link key={guide.slug} href={articleUrl(guide)}>{guide.title}</Link>);
}
