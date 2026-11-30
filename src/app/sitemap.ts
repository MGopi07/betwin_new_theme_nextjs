import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { blogService } from "@/lib/api/services/blog.service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Fetch blog slugs from API for dynamic sitemap entries
  let postRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await blogService.list({ per_page: 50 });
    postRoutes = res.data.map((post) => ({
      url: `${SITE.baseUrl}/updates/${post.slug}`,
      lastModified: post.published_at ? new Date(post.published_at) : new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  } catch {
    // API unavailable — sitemap will only include static routes
  }

  return [...staticRoutes, ...postRoutes];
}
