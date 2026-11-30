"use client";

import { Icon } from "@/components/ui/Icon";
import { BlogCard } from "./BlogCard";
import { useBlogList, useBlogCategories } from "@/hooks/useBlog";

// ─── Skeleton loader ──────────────────────────────────────────────────────────
function BlogSkeleton({ count = 9 }: { count?: number }) {
  return (
    <ul className="blog-grid" aria-label="Loading articles" aria-busy="true">
      {Array.from({ length: count }).map((_, i) => (
        <li key={i}>
          <div className="blog-card animate-pulse">
            <div className="blog-media bg-surface/60 rounded-xl" />
            <div className="blog-body space-y-3 p-5">
              <div className="h-3 w-24 rounded bg-white/10" />
              <div className="h-5 w-full rounded bg-white/10" />
              <div className="h-4 w-5/6 rounded bg-white/10" />
              <div className="h-4 w-4/6 rounded bg-white/10" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────
function Pagination({
  meta,
  onPage,
}: {
  meta: { current_page: number; last_page: number };
  onPage: (n: number) => void;
}) {
  if (meta.last_page <= 1) return null;
  const pages = Array.from({ length: meta.last_page }, (_, i) => i + 1);
  return (
    <nav
      className="mt-10 flex items-center justify-center gap-2"
      aria-label="Pagination"
    >
      <button
        className="btn btn-secondary !px-3 !py-2 !text-sm"
        disabled={meta.current_page === 1}
        onClick={() => onPage(meta.current_page - 1)}
        aria-label="Previous page"
      >
        <Icon name="chevron-left" />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPage(p)}
          className={`btn !px-3.5 !py-2 !text-sm ${
            p === meta.current_page
              ? "btn-primary"
              : "btn-secondary"
          }`}
          aria-current={p === meta.current_page ? "page" : undefined}
        >
          {p}
        </button>
      ))}
      <button
        className="btn btn-secondary !px-3 !py-2 !text-sm"
        disabled={meta.current_page === meta.last_page}
        onClick={() => onPage(meta.current_page + 1)}
        aria-label="Next page"
      >
        <Icon name="chevron-right" />
      </button>
    </nav>
  );
}

// ─── Main catalog ─────────────────────────────────────────────────────────────
export function UpdatesCatalog() {
  const { categories } = useBlogCategories();

  const {
    posts,
    meta,
    loading,
    error,
    category,
    search,
    goToPage,
    filterByCategory,
    filterBySearch,
  } = useBlogList({ perPage: 9 });

  return (
    <section id="latest" className="section !pt-4 sm:!pt-8">
      <div className="wrap">
        {/* ── Filters ── */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Category pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <button
              onClick={() => filterByCategory("")}
              className={`tag cursor-pointer transition-colors ${
                !category ? "border-gold/60 text-gold" : "hover:border-gold/40 hover:text-gold"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => filterByCategory(cat.slug)}
                className={`tag cursor-pointer transition-colors ${
                  category === cat.slug
                    ? "border-gold/60 text-gold"
                    : "hover:border-gold/40 hover:text-gold"
                }`}
              >
                {cat.name}
                <span className="ml-1 opacity-60">({cat.blogs_count})</span>
              </button>
            ))}
          </div>

          {/* Search */}
          <form
            role="search"
            className="relative flex items-center"
            onSubmit={(e) => {
              e.preventDefault();
              const q = (e.currentTarget.querySelector("input") as HTMLInputElement).value;
              filterBySearch(q);
            }}
          >
            <input
              type="search"
              defaultValue={search}
              placeholder="Search articles…"
              className="input !py-2 !pl-3.5 !pr-10 !text-sm w-56"
              onChange={(e) => {
                if (e.target.value === "") filterBySearch("");
              }}
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-snow transition"
            >
              <Icon name="arrow-right" className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* ── States ── */}
        {loading ? (
          <div className="mt-8 md:mt-10">
            <BlogSkeleton count={9} />
          </div>
        ) : error ? (
          <div className="mt-16 flex flex-col items-center gap-4 text-center">
            <Icon name="circle-help" className="h-10 w-10 text-muted" />
            <p className="t-body text-muted">{error}</p>
            <button
              className="btn btn-secondary"
              onClick={() => filterBySearch(search)}
            >
              Retry
            </button>
          </div>
        ) : posts.length === 0 ? (
          <div className="mt-16 flex flex-col items-center gap-4 text-center">
            <Icon name="sparkles" className="h-10 w-10 text-muted" />
            <p className="t-body text-muted">No articles found. Try a different search.</p>
            <button
              className="btn btn-secondary"
              onClick={() => { filterByCategory(""); filterBySearch(""); }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <ul
              className="blog-grid mt-8 md:mt-10"
              aria-label="Articles"
              aria-live="polite"
            >
              {posts.map((post) => (
                <li key={post.id} className="is-entering">
                  <BlogCard post={post} />
                </li>
              ))}
            </ul>

            {meta && (
              <Pagination meta={meta} onPage={goToPage} />
            )}
          </>
        )}
      </div>
    </section>
  );
}
