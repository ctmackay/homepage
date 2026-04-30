import { notFound } from "next/navigation";
import { getBlogPost, getBlogPosts } from "@/lib/blog";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="article-shell">
      <time>{post.date}</time>
      <h1>{post.title}</h1>
      <p className="lead">{post.summary}</p>
      <div className="article-body" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
