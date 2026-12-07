import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { articles } from "@/content/editorial";
import { articleUrl } from "@/lib/content";
import { getOffers, hasIndexablePage, statusOf } from "@/lib/offers";
import { info } from "@/lib/info";
export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const published = getOffers().filter(hasIndexablePage);
  const paths = ["/", "/guides", ...Object.entries(info).filter(([,p]) => p.index).map(([slug]) => "/" + slug)];
  for (const category of ["transfert-argent", "banques"]) {
    if (published.some(o => o.category === category)) paths.push("/" + category);
  }
  if (published.some(o => statusOf(o) === "active") || articles.some(a => a.kind === "pays")) paths.push("/pays");
  return [...paths.map(path => ({ url: siteUrl + path })),
    ...articles.map(a => ({ url: siteUrl + articleUrl(a), lastModified: a.updatedAt })),
    ...published.map(o => ({ url: siteUrl + "/" + o.slug, lastModified: o.updatedAt }))];
}
