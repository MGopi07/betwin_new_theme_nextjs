import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { BlogCard } from "@/components/blog/BlogCard";
import { ArticleShare } from "@/components/blog/ArticleShare";
import { blogService } from "@/lib/api/services/blog.service";
import { SITE } from "@/data/site";
import type { BlogPostSummary } from "@/lib/api/types";

const FALLBACK_IMAGE = "/images/populargames/4.webp";

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

// ─── Metadata ─────────────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { data: post } = await blogService.getBySlug(slug);
    return {
      title: post.seo?.title ?? post.title,
      description: post.seo?.description ?? post.summary,
      alternates: { canonical: `/updates/${slug}` },
      openGraph: {
        type: "article",
        title: post.seo?.title ?? post.title,
        description: post.seo?.description ?? post.summary,
        images: post.image
          ? [{ url: post.image, alt: post.title }]
          : [],
      },
    };
  } catch {
    return {};
  }
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let post: any;
  let categories: any[] = [];
  let recentList: any[] = [];
  let relatedList: any[] = [];

  try {
    const [blogRes, catRes, fallbackListRes] = await Promise.allSettled([
      blogService.getBySlug(slug),
      blogService.categories(),
      blogService.list({ per_page: 6 }),
    ]);

    if (blogRes.status === "fulfilled") {
      const res: any = blogRes.value;
      post = res?.data ?? res;
    }

    if (catRes.status === "fulfilled") {
      const res: any = catRes.value;
      categories = (res?.data ?? res) || [];
    }

    let allFallback: any[] = [];
    if (fallbackListRes.status === "fulfilled") {
      const res: any = fallbackListRes.value;
      allFallback = (res?.data ?? res ?? []).filter((p: any) => p.slug !== slug);
    }

    // Extract recent posts: prefer API sidebar > post.recent_posts > fallback
    recentList =
      post?.sidebar?.recent_posts?.length
        ? post.sidebar.recent_posts
        : post?.recent_posts?.length
        ? post.recent_posts
        : allFallback.slice(0, 4);

    // Extract related posts: prefer API sidebar > post.related_posts > fallback
    relatedList =
      post?.sidebar?.related_posts?.length
        ? post.sidebar.related_posts
        : post?.related_posts?.length
        ? post.related_posts
        : allFallback.slice(0, 3);

    // If categories weren't loaded separately, check sidebar.categories
    if ((!categories || categories.length === 0) && post?.sidebar?.categories?.length) {
      categories = post.sidebar.categories;
    }
  } catch {
    notFound();
  }

  if (!post || typeof post !== "object") {
    notFound();
  }

  const image = post.image_url || post.image || FALLBACK_IMAGE;
  const categoryName = post.category?.name ?? "Update";
  const excerpt = post.excerpt || post.summary || "";
  const contentHtml = post.content || post.body || post.description || "";
  const dateFormatted = post.published_date_formatted || (post.published_date ? formatDate(post.published_date) : (post.published_at ? formatDate(post.published_at) : ""));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: excerpt,
    image: image.startsWith("http") ? image : `${SITE.baseUrl}${image}`,
    author: { "@type": "Organization", name: "BETWIN" },
    publisher: { "@type": "Organization", name: "BETWIN" },
    datePublished: post.published_date || post.published_at,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="relative">
        <header className="page-hero has-watermark !pb-12 md:!pb-16">
          <div className="hero-lighting" aria-hidden="true">
            <span className="hero-beam right-0 top-[16%] w-[55%]" />
            <span className="hero-beam right-0 top-[28%] w-[38%] opacity-60" />
          </div>
          <span
            className="section-watermark wm-top-right"
            data-drift="-0.12"
            aria-hidden="true"
          >
            BETWIN
          </span>

          <div className="wrap max-w-4xl">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Updates", href: "/updates" },
                { label: post.title },
              ]}
            />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="tag">
                <Icon name="sparkles" /> {categoryName}
              </span>
              <span className="tag !bg-white/5 !text-white/60">
                <Icon name="circle-check" /> Verified Update
              </span>
            </div>

            <h1 className="t-page !text-3xl sm:!text-4xl lg:!text-[2.75rem] !leading-[1.18] !tracking-tight mt-5 text-white">
              {post.title}
            </h1>

            {excerpt && (
              <p className="t-lead !text-base sm:!text-lg !leading-relaxed mt-4 max-w-2xl text-white/70">
                {excerpt}
              </p>
            )}

            <div className="post-meta mt-6 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-white/60">
              <span className="font-semibold text-white/90">BETWIN Editorial</span>
              <span className="post-dot" aria-hidden="true" />
              {post.read_time && <span>{post.read_time} min read</span>}
              {dateFormatted && (
                <>
                  <span className="post-dot" aria-hidden="true" />
                  <time dateTime={post.published_date || post.published_at}>
                    {dateFormatted}
                  </time>
                </>
              )}
            </div>
          </div>
        </header>

        <section className="section !pt-8 sm:!pt-12">
          <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
            {/* ── Main content ── */}
            <div className="min-w-0">
              {/* Featured article hero banner */}
              <div className="article-hero-media mb-10 overflow-hidden rounded-2xl border border-white/10 bg-surface/50 shadow-2xl relative">
                <Image
                  src={image}
                  alt={post.image_alt || post.title}
                  width={960}
                  height={520}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="w-full max-h-[440px] object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              </div>

              {/* Render backend HTML content with styled wrapper */}
              <div
                className="prose-article"
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />

              {/* Share & return actions */}
              <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <ArticleShare title={post.title} />
                <Link href="/updates" className="link-arrow">
                  All updates &amp; news <Icon name="arrow-right" />
                </Link>
              </div>
            </div>

            {/* ── Sticky Sidebar ── */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              {/* Search Widget */}
              <div className="card relative overflow-hidden !rounded-2xl border border-white/10 bg-gradient-to-b from-[#16161b] to-[#0e0e12] p-5 shadow-xl backdrop-blur-md">
                <div className="flex items-center justify-between mb-3.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-crimson">
                    <span className="inline-block h-1 w-3.5 rounded-full bg-crimson" />
                    Search
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-muted">
                    <Icon name="compass" className="h-3.5 w-3.5" />
                  </span>
                </div>
                <form
                  action="/updates"
                  method="GET"
                  className="relative flex items-center"
                >
                  <input
                    type="search"
                    name="q"
                    placeholder="Search articles..."
                    className="w-full rounded-xl border border-white/10 bg-black/50 py-2.5 pl-3.5 pr-10 text-xs text-snow placeholder:text-muted/70 transition-all focus:border-crimson focus:bg-black/70 focus:outline-none focus:ring-1 focus:ring-crimson"
                  />
                  <button
                    type="submit"
                    aria-label="Search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-lg bg-crimson/15 text-crimson hover:bg-crimson hover:text-white transition-colors"
                  >
                    <Icon name="arrow-right" className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>

              {/* Recent posts */}
              {Boolean(recentList && recentList.length > 0) && (
                <div className="card relative overflow-hidden !rounded-2xl border border-white/10 bg-gradient-to-b from-[#16161b] to-[#0e0e12] p-5 shadow-xl backdrop-blur-md">
                  <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-crimson">
                      <span className="inline-block h-1 w-3.5 rounded-full bg-crimson" />
                      Recent Updates
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-crimson/10 text-crimson">
                      <Icon name="sparkles" className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <ul className="divide-y divide-white/5">
                    {recentList.map((item: BlogPostSummary) => (
                      <li key={item.slug} className="py-3 first:pt-0 last:pb-0">
                        <Link
                          href={`/updates/${item.slug}`}
                          className="group flex gap-3.5 items-center rounded-xl p-1.5 -mx-1.5 transition-colors hover:bg-white/[0.03]"
                        >
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/60 shadow-md">
                            <Image
                              src={item.image_url || item.image || FALLBACK_IMAGE}
                              alt={item.image_alt || item.title}
                              width={56}
                              height={56}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-crimson">
                              {item.category?.name ?? "Update"}
                            </span>
                            <p className="line-clamp-2 text-xs font-semibold text-white/90 transition-colors group-hover:text-gold mt-0.5 leading-snug">
                              {item.title}
                            </p>
                            {(item.published_date_formatted || item.published_date) && (
                              <span className="block text-[10px] text-white/40 mt-1">
                                {item.published_date_formatted || (item.published_date ? formatDate(item.published_date) : "")}
                              </span>
                            )}
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Categories */}
              {Boolean(categories && categories.length > 0) && (
                <div className="card relative overflow-hidden !rounded-2xl border border-white/10 bg-gradient-to-b from-[#16161b] to-[#0e0e12] p-5 shadow-xl backdrop-blur-md">
                  <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-crimson">
                      <span className="inline-block h-1 w-3.5 rounded-full bg-crimson" />
                      Browse Categories
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-muted">
                      <Icon name="layout-grid" className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat: any) => (
                      <Link
                        key={cat.slug || cat.id}
                        href={`/updates?category=${cat.slug || cat.id}`}
                        className="group inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/80 transition-all hover:border-gold/40 hover:bg-gold/10 hover:text-gold"
                      >
                        <span>{cat.name}</span>
                        {cat.blogs_count !== undefined && (
                          <span className="rounded-full bg-white/10 px-1.5 py-0.2 text-[10px] font-semibold text-white/60 group-hover:bg-gold/20 group-hover:text-gold">
                            {cat.blogs_count}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </section>
      </article>

      {/* Related blogs section (1 row 3 columns) */}
      {Boolean(relatedList && relatedList.length > 0) && (
        <section className="section bg-band section-deferred !py-14 sm:!py-20 border-t border-white/5">
          <div className="wrap">
            <div className="section-head reveal mb-10">
              <div className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-6 rounded-full bg-crimson" />
                <p className="eyebrow !mb-0">Keep reading</p>
              </div>
              <h2 className="t-h2 mt-3">
                Related <span className="text-gold-grad">Articles</span>
              </h2>
              <p className="t-small mt-2 max-w-md text-white/60">
                Explore more guides, platform announcements, and tips from BETWIN.
              </p>
            </div>
            <ul className="blog-grid" aria-label="Related articles">
              {relatedList.slice(0, 3).map((item: BlogPostSummary) => (
                <li key={item.slug} className="reveal">
                  <BlogCard post={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
