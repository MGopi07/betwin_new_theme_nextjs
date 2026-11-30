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
          width={featured ? 720 : 450}
          height={featured ? 480 : 320}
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
        <div className="post-meta">
          <span>BETWIN Team</span>
          <span className="post-dot" aria-hidden="true" />
          {post.read_time && <span>{post.read_time} min read</span>}
          {dateFormatted && (
            <>
              <span className="post-dot" aria-hidden="true" />
              <span>{dateFormatted}</span>
            </>
          )}
        </div>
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
