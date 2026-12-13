import { test, expect } from "@playwright/test";

const path = "/code-parrainage-sendwave";
const canonical = "https://codeparrainage.co" + path;
const original = "/images/code-parrainage-sendwave.webp";
const title = "Code parrainage Sendwave I4H9G – 20 € de crédit · CodeParrainage";

test("Sendwave présente les preuves, les conditions et la canonique dans le HTML initial", async ({ browser, baseURL, request }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  const response = await page.goto(path);
  expect(response?.status()).toBe(200);
  expect(response?.headers()["x-robots-tag"] ?? "").not.toMatch(/noindex|none/i);
  await expect(page.locator("h1")).toHaveText("Code de parrainage Sendwave I4H9G pour obtenir 20 € de crédit");
  await expect(page.locator("article header code")).toHaveText("I4H9G");
  await expect(page.locator("article header")).toContainText("20 € de crédit sur votre premier transfert éligible depuis la France");
  await expect(page.getByRole("row", { name: /Minimum de l’offre/ })).toContainText("selon le pays d’envoi et la destination");
  await expect(page.getByRole("row", { name: /Avantage du parrain/ })).toContainText(/20 €.*prochain envoi.*livraison/);
  await expect(page.locator("#reperes + figure img")).toHaveAttribute("alt", /I4H9G et 20 € pour le filleul/);
  await expect(page.locator("figure time")).toHaveAttribute("datetime", "2026-12-13");
  await expect(page.locator("#utilisation")).toContainText("Saisir le code promotionnel");
  await expect(page.locator("#questions summary")).toHaveCount(5);
  await expect(page.locator("article")).not.toContainText(/50\s*(?:€|EUR)|BonusFoundry/i);
  await expect(page.getByRole("link", { name: "Site officiel de Sendwave" })).toHaveAttribute("href", "https://www.sendwave.com/fr");
  await expect(page).toHaveTitle(title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /20 € de crédit.*I4H9G.*premier envoi/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonical);
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute("content", title);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
  const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(s => JSON.parse(s));
  expect(schemas.map(s => s["@type"]).sort()).toEqual(["Article", "BreadcrumbList"]);
  const sources = await page.locator("#sources li a").evaluateAll(links => links.map(a => a.getAttribute("href")));
  expect(schemas.find(s => s["@type"] === "Article")).toMatchObject({
    mainEntityOfPage: canonical, inLanguage: "fr", dateModified: "2026-12-13", citation: sources,
    author: { name: "CodeParrainage" }, publisher: { name: "CodeParrainage" },
  });
  expect(schemas.find(s => s["@type"] === "BreadcrumbList").itemListElement.at(-1)).toMatchObject({ name: "Code parrainage Sendwave", item: canonical });
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>" + canonical + "</loc>\n<lastmod>2026-12-13</lastmod>");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/User-Agent: \*\s+Allow: \//i);
  expect(robots).not.toMatch(/^Disallow:\s*\//im);
  for (const alias of ["/sendwave", "/code-bonus-sendwave", "/code-promo-sendwave"]) expect((await request.get(alias)).status()).toBe(404);
  await page.goto("/transfert-argent");
  await expect(page.locator(`main a[href="${path}"]`)).toContainText("20 € de crédit");
  await page.goto("/guides/envoyer-argent-maroc");
  const bonusRow = page.getByRole("row", { name: /Sendwave.*20 € de crédit/ });
  await expect(bonusRow).toContainText("peut fixer un minimum");
  await expect(bonusRow.locator(`a[href="${path}"]`)).toBeVisible();
  await page.close();
});

for (const [width, height] of [[1440, 900], [375, 812], [320, 568]]) {
  test(`Sendwave à ${width} px · copie, FAQ et capture originale`, async ({ browser, baseURL }, testInfo) => {
    const touch = width < 600;
    const context = await browser.newContext({ baseURL, viewport: { width, height }, hasTouch: touch });
    await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: baseURL! });
    const page = await context.newPage();
    await page.goto("/recherche?q=sendwave");
    await page.locator(`main a[href="${path}"]`).click();
    await page.evaluate(() => document.fonts.ready);
    const copy = page.getByRole("button", { name: "Copier le code" });
    await expect(copy).toBeInViewport({ ratio: 1 });
    await expect(page.locator("article header h2")).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`sendwave-${width}.png`) });
    if (touch) await copy.tap();
    else await copy.press("Enter");
    await expect(page.locator(".referral-box [role=status]")).toHaveText("Code copié");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("I4H9G");
    const faq = page.locator("#questions details").filter({ hasText: "ne s’affichent pas" });
    if (touch) await faq.locator("summary").tap();
    else await faq.locator("summary").press("Enter");
    await expect(faq.locator("p")).toBeVisible();
    await expect(faq.locator("p")).toContainText("avant de payer");
    const preview = page.locator("figure img");
    await preview.scrollIntoViewIfNeeded();
    await preview.evaluate(node => (node as HTMLImageElement).decode());
    const bounds = await preview.boundingBox();
    expect(bounds!.width).toBeLessThanOrEqual(280);
    expect(bounds!.width / bounds!.height).toBeCloseTo(728 / 1600);
    const enlarge = page.getByRole("link", { name: /Agrandir la capture originale/ });
    if (touch) await enlarge.tap();
    else await enlarge.press("Enter");
    await expect(page).toHaveURL(new URL(original, baseURL).href);
    expect(await page.locator("img").evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight])).toEqual([728, 1600]);
    await context.close();
  });
}
