import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/data/posts";
import { Icon } from "@/components/ui/Icon";

export function BlogCard({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  return (
    <article className={`blog-card ${featured ? "is-featured" : ""}`}>
      <div className="blog-media">
        <Image
          src={post.image}
          alt={post.imageAlt}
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
          <Icon name={post.icon} /> {post.category}
        </span>
      </div>
      <div className="blog-body">
        <div className="post-meta">
          <span>BETWIN Team</span>
          <span className="post-dot" aria-hidden="true" />
          <span>{post.readTime} min read</span>
        </div>
        <h3 className="blog-title">
          <Link href={`/updates/${post.slug}`} className="stretched">
            {post.title}
          </Link>
        </h3>
        <p className="post-excerpt">{post.excerpt}</p>
        <span className="link-arrow" aria-hidden="true">
          Read article <Icon name="arrow-right" />
        </span>
      </div>
    </article>
  );
}
