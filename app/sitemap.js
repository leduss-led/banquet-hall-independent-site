import { getBlogIndex } from "./blog/blogData";
import { company } from "./data/company";

export default function sitemap() {
  const base = company.website;
  const now = new Date();
  const staticRoutes = [
    "",
    "/services",
    "/design-styles",
    "/about",
    "/contact",
    "/inquiry",
    "/blog"
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: now,
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : 0.8
    })),
    ...getBlogIndex().map((post) => ({
      url: `${base}${post.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65
    }))
  ];
}
