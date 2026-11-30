import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { POSTS } from "@/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/games",
    "/slot-games-namibia",
    "/lucky6-game-namibia",
    "/bingo-games-namibia",
    "/updates",
    "/contact",
  ].map((route) => ({
    url: `${SITE.baseUrl}${route}`,
    lastModified: new Date("2026-11-26"),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const postRoutes = POSTS.map((post) => ({
    url: `${SITE.baseUrl}/updates/${post.slug}`,
    lastModified: new Date("2026-11-26"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...postRoutes];
}
