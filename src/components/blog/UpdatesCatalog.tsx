import { POSTS } from "@/data/posts";
import { BlogCard } from "./BlogCard";

export function UpdatesCatalog() {
  return (
    <section id="latest" className="section">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Latest stories</p>
          <h2 className="t-h2">
            Offers, guides &amp;{" "}
            <span className="text-gold-grad">announcements</span>
          </h2>
        </div>

        <ul className="blog-grid mt-10 md:mt-12" aria-label="Articles">
          {POSTS.map((post, i) => (
            <li
              key={post.slug}
              className={`is-entering ${i === 0 ? "is-featured-item" : ""}`}
            >
              <BlogCard post={post} featured={i === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
