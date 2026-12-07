import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/posts";
import { site } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const blogs = getBlogPosts().map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/blog`, lastModified: new Date(), changeFrequency: "weekly" },
    ...blogs,
  ];
}
