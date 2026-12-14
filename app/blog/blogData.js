import { readFileSync } from "fs";
import path from "path";

const contentDir = path.join(process.cwd(), "content", "blog");
const indexPath = path.join(contentDir, "leduss-110-blog-index.csv");
const packPath = path.join(contentDir, "leduss-110-seo-blog-content-pack.md");

// Exclude location-specific and former case-study material from public guides.
const archivedTopic = /case[ -]stud(?:y|ies)|Malaysia|Saudi[ -]Arabia|Kazakhstan|Uzbekistan|Qatar|Indonesia|Thailand|Vietnam|Turkey|India\\b|Central Asia|Dubai|UAE|Middle East|Guangzhou|Hangzhou|Wuhan|Shanghai|Chengdu|Shenzhen|Nanjing|Xiamen|Zhengzhou|Qingdao|Foshan|\\bChina\\b|Kuwait|Oman|Philippines|Cambodia|Singapore|Azerbaijan|Georgia|Iraq|Pakistan|Bangladesh|Kenya|Nigeria|Kyrgyzstan|Kyrgyz Republic|Tajikistan|Turkmenistan|Almaty|Bishkek|Astana|Tashkent|Dushanbe|Ashgabat|\\bBaku\\b|Tbilisi|Baghdad|Karachi|Islamabad|Dhaka|Nairobi|Lagos|Manila|Cebu|Phnom Penh|\\bMuscat\\b|Doha|Riyadh|Jeddah|Abu Dhabi|Sharjah|Dubai|Singapore City|\\bLondon\\b|\\bNew York\\b|\\bLos Angeles\\b|\\bToronto\\b|\\bSydney\\b|\\bMelbourne\\b|\\bParis\\b|\\bBerlin\\b|\\bTokyo\\b|\\bSeoul\\b|\\bJakarta\\b|\\bBangkok\\b|\\bHanoi\\b|\\bKuala Lumpur\\b|\\bIstanbul\\b|\\bDelhi\\b|\\bMumbai\\b|\\bCairo\\b|\\bJohannesburg\\b|\\bMoscow\\b|\\bDoha\\b|\\bManama\\b|\\bAmman\\b|\\bBeirut\\b|\\bTehran\\b|\\bKabul\\b|\\bColombo\\b|\\bKathmandu\\b|\\bTirana\\b|\\bPrague\\b|\\bVienna\\b|\\bRome\\b|\\bMadrid\\b|\\bLisbon\\b|\\bAmsterdam\\b|\\bBrussels\\b|\\bCopenhagen\\b|\\bStockholm\\b|\\bOslo\\b|\\bHelsinki\\b|\\bWarsaw\\b|\\bBudapest\\b|\\bAthens\\b|\\bMexico City\\b|\\bSao Paulo\\b|\\bBuenos Aires\\b|\\bLima\\b|\\bBogota\\b|\\bSantiago\\b|\\bAccra\\b|\\bKampala\\b|\\bAddis Ababa\\b|\\bDakar\\b|\\bCasablanca\\b/i;
const projectMeasurement = /\d[\d.,]*\s*(?:square\s*(?:met(?:er|re)|feet|foot)|sq\.?\s*(?:ft|m)\b|m²|sqm\b|meters?\b|metres?\b)|\b(?:19|20)\d\d\b/i;

function parseCsvLine(line) {
  return [...line.matchAll(/"([^"]*)"/g)].map((match) => match[1]);
}

export function getBlogIndex() {
  const csv = readFileSync(indexPath, "utf8");
  return csv
    .trim()
    .split("\n")
    .slice(1)
    .filter((line) => !archivedTopic.test(line) && !projectMeasurement.test(line))
    .map((line, index) => {
      const [title, keyword, intent, slug, cluster] = parseCsvLine(line);
      return {
        id: index + 1,
        title,
        keyword,
        intent,
        slug,
        path: slug,
        slugKey: slug.replace("/blog/", ""),
        cluster
      };
    });
}

export function getArticleBySlug(slug) {
  const item = getBlogIndex().find((entry) => entry.slugKey === slug);

  if (!item) {
    return null;
  }

  const pack = readFileSync(packPath, "utf8");
  const articles = pack.split(/\n---\n\n## Article \d+\n\n/g).slice(1);
  const source = articles.find((article) => article.includes(`**URL Slug:** ${item.slug}`));

  if (!source) {
    return null;
  }

  const markdown = source.split("\n").filter((line) => !archivedTopic.test(line) && !projectMeasurement.test(line)).join("\n");

  const meta = {
    seoTitle: markdown.match(/\*\*SEO Title:\*\* (.+)/)?.[1]?.trim(),
    description: markdown.match(/\*\*Meta Description:\*\* (.+)/)?.[1]?.trim(),
    h1: markdown.match(/^# (.+)$/m)?.[1]?.trim()
  };

  return {
    ...item,
    ...meta,
    markdown
  };
}

export function getFeaturedArticles() {
  const priority = new Set([
    "banquet-hall-design-cost-guide-what-affects-budget-in-overseas-projects",
    "hotel-ballroom-renovation-cost-guide-scope-downtime-and-upgrade-priorities",
    "turnkey-banquet-hall-solution-what-should-be-included-before-you-sign"
  ]);

  const all = getBlogIndex();
  return [
    ...all.filter((item) => priority.has(item.slugKey)),
    ...all.filter((item) => !priority.has(item.slugKey)).slice(0, 3)
  ];
}
