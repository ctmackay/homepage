import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";

const postsDirectory = path.join(process.cwd(), "src/content/blog");

const frontmatterSchema = z.object({
  title: z.string(),
  date: z.string(),
  summary: z.string(),
  tags: z.array(z.string()).default([]),
  published: z.boolean().default(true)
});

export type BlogPost = z.infer<typeof frontmatterSchema> & {
  slug: string;
};

export type BlogPostWithHtml = BlogPost & {
  html: string;
};

export async function getBlogPosts(): Promise<BlogPost[]> {
  const entries = await fs.readdir(postsDirectory, { withFileTypes: true });
  const posts = await Promise.all(
    entries
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map(async (entry) => {
        const slug = entry.name.replace(/\.md$/, "");
        const source = await fs.readFile(path.join(postsDirectory, entry.name), "utf8");
        const parsed = matter(source);
        const metadata = frontmatterSchema.parse(parsed.data);
        return { slug, ...metadata };
      })
  );

  return posts
    .filter((post) => post.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getBlogPost(slug: string): Promise<BlogPostWithHtml | null> {
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, "");
  const filePath = path.join(postsDirectory, `${safeSlug}.md`);

  try {
    const source = await fs.readFile(filePath, "utf8");
    const parsed = matter(source);
    const metadata = frontmatterSchema.parse(parsed.data);

    if (!metadata.published) {
      return null;
    }

    return {
      slug: safeSlug,
      ...metadata,
      html: marked.parse(parsed.content, { async: false }) as string
    };
  } catch {
    return null;
  }
}
