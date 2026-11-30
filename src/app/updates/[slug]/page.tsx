import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { POSTS, getPostBySlug, getRelatedPosts, type PostBlock } from "@/data/posts";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { BlogCard } from "@/components/blog/BlogCard";
import { ArticleShare } from "@/components/blog/ArticleShare";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/updates/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image, alt: post.imageAlt }],
    },
  };
}

function renderBlock(block: PostBlock, idx: number) {
  switch (block.type) {
    case "p":
      return <p key={idx}>{block.text}</p>;
    case "h2":
      return (
        <h2 key={idx} id={block.id}>
          {block.text}
        </h2>
      );
    case "h3":
      return <h3 key={idx}>{block.text}</h3>;
    case "ol":
      return (
        <ol key={idx}>
          {block.items.map((item, i) => (
            <li key={i}>
              {item.strong && <strong>{item.strong}</strong>}
              {item.text}
            </li>
          ))}
        </ol>
      );
    case "ul":
      return (
        <ul key={idx}>
          {block.items.map((item, i) => (
            <li key={i}>
              {item.strong && <strong>{item.strong}</strong>}
              {item.text}
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <div key={idx} className="callout">
          <Icon name={block.icon} />
          <p>
            <strong>{block.strong}</strong>
            {block.text}
          </p>
        </div>
      );
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const toc = post.blocks.filter(
    (b): b is Extract<PostBlock, { type: "h2" }> => b.type === "h2"
  );
  const related = getRelatedPosts(post.slug, 3);
  const recentPosts = POSTS.filter((p) => p.slug !== post.slug).slice(0, 4);
  const categories = Array.from(new Set(POSTS.map((p) => p.category)));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE.baseUrl}${post.image}`,
    author: { "@type": "Organization", name: "BETWIN" },
    publisher: { "@type": "Organization", name: "BETWIN" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article>
        <header className="page-hero has-watermark">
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
            <span className="tag mt-6">
              <Icon name={post.icon} /> {post.category}
            </span>
            <h1 className="t-page !text-3xl sm:!text-4xl lg:!text-[3rem] !leading-[1.12] !tracking-tight mt-5">
              {post.title}
            </h1>
            <p className="t-lead !text-base sm:!text-lg !leading-relaxed mt-4 max-w-2xl text-muted">
              {post.excerpt}
            </p>
            <div className="post-meta mt-6">
              <span>BETWIN Team</span>
              <span className="post-dot" aria-hidden="true" />
              <span>{post.readTime} min read</span>
            </div>
          </div>
        </header>

        <section className="section">
          <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
            <div className="min-w-0">
              <div className="article-hero-media mb-10 overflow-hidden rounded-[20px] border border-white/10 shadow-2xl">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  width={800}
                  height={400}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="w-full max-h-[380px] sm:max-h-[420px] object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="prose-article">
                {post.blocks.map((block, i) => renderBlock(block, i))}
              </div>

              <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
                <ArticleShare title={post.title} />
                <Link href="/updates" className="link-arrow">
                  All updates <Icon name="arrow-right" />
                </Link>
              </div>
            </div>

            <aside className="space-y-6">
              {/* Search Widget */}
              <div className="glass p-5">
                <p className="eyebrow !text-xs">Search</p>
                <form
                  action="/updates"
                  method="GET"
                  className="relative mt-3 flex items-center"
                >
                  <input
                    type="search"
                    name="q"
                    placeholder="Search articles..."
                    className="w-full rounded-xl border border-white/10 bg-surface/80 py-2.5 pl-3.5 pr-10 text-sm text-snow placeholder:text-muted focus:border-red focus:outline-none focus:ring-1 focus:ring-red"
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

              {/* Recent Posts Widget */}
              <div className="glass p-5">
                <p className="eyebrow !text-xs">Recent Posts</p>
                <ul className="mt-3 divide-y divide-white/5 space-y-3">
                  {recentPosts.map((item) => (
                    <li key={item.slug} className="pt-3 first:pt-0">
                      <Link
                        href={`/updates/${item.slug}`}
                        className="group flex gap-3 items-center"
                      >
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-surface">
                          <Image
                            src={item.image}
                            alt=""
                            width={56}
                            height={56}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-gold">
                            {item.category}
                          </span>
                          <p className="line-clamp-2 text-xs font-medium text-snow transition group-hover:text-gold mt-0.5">
                            {item.title}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Categories Widget */}
              <div className="glass p-5">
                <p className="eyebrow !text-xs">Categories</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <li key={cat}>
                      <Link
                        href="/updates"
                        className="tag !text-xs transition hover:border-gold/50 hover:text-gold"
                      >
                        {cat}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </article>

      {related.length > 0 && (
        <section className="section bg-band section-deferred">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Keep reading</p>
              <h2 className="t-h2">
                More from <span className="text-gold-grad">BETWIN</span>
              </h2>
            </div>
            <ul className="blog-grid mt-10" aria-label="Related articles">
              {related.map((item) => (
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
