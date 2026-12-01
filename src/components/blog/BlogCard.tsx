import Link from "next/link";
import Image from "next/image";
import type { BlogPostSummary } from "@/lib/api/types";
import { Icon } from "@/components/ui/Icon";

/** Format ISO date string → "Nov 30, 2026" */
function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

const FALLBACK_IMAGE = "/images/populargames/4.webp";

export function BlogCard({
  post,
  featured = false,
}: {
  post: BlogPostSummary;
  featured?: boolean;
}) {
  const image = post.image_url || post.image || FALLBACK_IMAGE;
  const categoryName = post.category?.name ?? "Update";
  const excerpt = post.excerpt || post.summary || "";
  const dateFormatted = post.published_date_formatted || (post.published_date ? formatDate(post.published_date) : (post.published_at ? formatDate(post.published_at) : ""));

  return (
    <article className={`blog-card ${featured ? "is-featured" : ""}`}>
      <div className="blog-media">
        <Image
          src={image}
          alt={post.image_alt || post.title}
          fill
          loading={featured ? "eager" : "lazy"}
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 50vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
        />
        <span className="post-cat blog-badge">
          <Icon name="sparkles" /> {categoryName}
        </span>
      </div>
      <div className="blog-body">
        {(dateFormatted || post.read_time) && (
          <div className="post-meta">
            {dateFormatted && (
              <span className="inline-flex items-center gap-1.5">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0 opacity-80"
                >
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                  <path d="M16 2v4" />
                  <path d="M8 2v4" />
                  <path d="M3 10h18" />
                </svg>
                <span>{dateFormatted}</span>
              </span>
            )}
            {dateFormatted && post.read_time && (
              <span className="post-dot" aria-hidden="true" />
            )}
            {post.read_time && <span>{post.read_time} min read</span>}
          </div>
        )}
        <h3 className="blog-title">
          <Link href={`/updates/${post.slug}`} className="stretched">
            {post.title}
          </Link>
        </h3>
        {excerpt && <p className="post-excerpt">{excerpt}</p>}
        <span className="link-arrow" aria-hidden="true">
          Read article <Icon name="arrow-right" />
        </span>
      </div>
    </article>
  );
}
