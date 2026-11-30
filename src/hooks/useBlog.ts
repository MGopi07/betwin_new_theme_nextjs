"use client";

import { useState, useEffect, useCallback, useTransition } from "react";
import { blogService } from "@/lib/api/services/blog.service";
import type {
  BlogPostSummary,
  BlogCategory,
  PaginatedResponse,
  BlogListParams,
} from "@/lib/api/types";

// ─── useBlogList ──────────────────────────────────────────────────────────────

export interface UseBlogListOptions {
  initialPage?: number;
  perPage?: number;
  initialCategory?: string;
  initialSearch?: string;
}

export function useBlogList(opts: UseBlogListOptions = {}) {
  const { initialPage = 1, perPage = 8, initialCategory = "", initialSearch = "" } = opts;

  const [page, setPage]           = useState(initialPage);
  const [category, setCategory]   = useState(initialCategory);
  const [search, setSearch]       = useState(initialSearch);
  const [result, setResult]       = useState<PaginatedResponse<BlogPostSummary> | null>(null);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const fetch = useCallback(
    async (params: BlogListParams) => {
      setLoading(true);
      setError(null);
      try {
        const data = await blogService.list(params);
        setResult(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load posts.");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetch({ page, per_page: perPage, category: category || undefined, search: search || undefined });
  }, [fetch, page, perPage, category, search]);

  const goToPage = (n: number) =>
    startTransition(() => setPage(n));

  const filterByCategory = (slug: string) =>
    startTransition(() => { setCategory(slug); setPage(1); });

  const filterBySearch = (q: string) =>
    startTransition(() => { setSearch(q); setPage(1); });

  return {
    posts:      result?.data ?? [],
    meta:       result?.meta ?? null,
    loading:    loading || isPending,
    error,
    page,
    category,
    search,
    goToPage,
    filterByCategory,
    filterBySearch,
  };
}

// ─── useBlogCategories ────────────────────────────────────────────────────────

export function useBlogCategories() {
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState<string | null>(null);

  useEffect(() => {
    blogService
      .categories()
      .then((res) => setCategories(res.data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load categories.")
      )
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading, error };
}
