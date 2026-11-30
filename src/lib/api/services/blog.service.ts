/**
 * Blog Service
 * ─────────────────────────────────────────────────────────────────────────────
 * All blog-related API calls in one place.
 */

import { apiClient, buildQuery } from "@/lib/api/client";
import type {
  BlogListParams,
  BlogPost,
  BlogPostSummary,
  BlogCategory,
  PaginatedResponse,
} from "@/lib/api/types";

const BASE = "/api/v1";

export const blogService = {
  /**
   * GET /api/v1/blogs
   * Paginated list of active blogs, ordered newest first.
   * Supports search, category filter, and pagination.
   */
  list(params: BlogListParams = {}) {
    const qs = buildQuery({
      page: params.page ?? 1,
      per_page: params.per_page ?? 8,
      category: params.category,
      search: params.search,
    });
    return apiClient.get<PaginatedResponse<BlogPostSummary>>(
      `${BASE}/blogs${qs}`,
      { next: { revalidate: 60 } }
    );
  },

  /**
   * GET /api/v1/blogs/:slug
   * Full blog post with HTML content, SEO meta, related & recent posts.
   * Also increments the view counter on the backend.
   */
  getBySlug(slug: string) {
    return apiClient.get<{ data: BlogPost }>(`${BASE}/blogs/${slug}`, {
      next: { revalidate: 300 },
    });
  },

  /**
   * GET /api/v1/blog-categories
   * All active categories with blog count per category.
   */
  categories() {
    return apiClient.get<{ data: BlogCategory[] }>(`${BASE}/blog-categories`, {
      next: { revalidate: 300 },
    });
  },
};
