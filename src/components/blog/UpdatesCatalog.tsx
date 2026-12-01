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
        <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-surface/55 p-3 sm:p-4 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
          {/* Category pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by category"
          >
            <button
              type="button"
              onClick={() => filterByCategory("")}
              aria-pressed={!category}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                !category
                  ? "border-crimson bg-crimson text-white shadow-[0_0_20px_-4px_rgba(228,6,59,0.6)]"
                  : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
              }`}
            >
              All
            </button>
            {categories.map((cat) => {
              const isActive = category === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => filterByCategory(cat.slug)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold capitalize transition-all cursor-pointer ${
                    isActive
                      ? "border-crimson bg-crimson text-white shadow-[0_0_20px_-4px_rgba(228,6,59,0.6)]"
                      : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                      isActive
                        ? "bg-black/25 text-white"
                        : "bg-white/10 text-white/65"
                    }`}
                  >
                    {cat.blogs_count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search */}
          <search className="w-full lg:w-72 shrink-0">
            <form
              role="search"
              className="relative flex items-center"
              onSubmit={(e) => {
                e.preventDefault();
                const q = (
                  e.currentTarget.querySelector("input") as HTMLInputElement
                ).value;
                filterBySearch(q);
              }}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/45"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                aria-label="Search articles"
                defaultValue={search}
                placeholder="Search articles…"
                className="block w-full rounded-xl border border-white/12 bg-black/35 py-2.5 pl-10 pr-11 text-sm text-white placeholder:text-white/40 transition-colors focus:border-crimson focus:bg-black/50 focus:outline-none"
                onChange={(e) => {
                  if (e.target.value === "") filterBySearch("");
                }}
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-lg bg-white/8 text-white/70 transition-colors hover:bg-crimson hover:text-white cursor-pointer"
              >
                <Icon name="arrow-right" className="h-3.5 w-3.5" />
              </button>
            </form>
          </search>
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
