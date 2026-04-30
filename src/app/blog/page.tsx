import Link from "next/link";
import { getBlogPosts } from "@/lib/blog";

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <section className="page-shell">
      <p className="eyebrow">Blog</p>
      <h1>Writing</h1>
      <div className="post-list large">
        {posts.map((post) => (
          <Link href={`/blog/${post.slug}`} key={post.slug}>
            <time>{post.date}</time>
            <strong>{post.title}</strong>
            <span>{post.summary}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
