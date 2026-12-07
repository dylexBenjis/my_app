import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, getSortedBlogPosts, readingTime } from "@/lib/posts";

type Props = {
  /** Show only the newest N posts. */
  limit?: number;
};

const PostList = ({ limit }: Props) => {
  const posts = getSortedBlogPosts().slice(0, limit);

  return (
    <ul className="flex flex-col gap-4">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/blog/${post.slug}`}
            className="group flex flex-col-reverse gap-5 rounded-2xl border bg-card/60 p-4 backdrop-blur transition-all duration-300 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5 sm:flex-row sm:items-center"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-2 sm:px-2">
              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <time dateTime={post.metadata.publishedAt}>
                  {formatDate(post.metadata.publishedAt)}
                </time>
                <span aria-hidden>·</span>
                <span>{readingTime(post.content)}</span>
              </div>
              <h3 className="flex items-start gap-1 text-lg font-semibold tracking-tight group-hover:text-brand">
                {post.metadata.title}
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </h3>
              <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {post.metadata.summary}
              </p>
            </div>
            {post.metadata.image && (
              <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl border bg-muted sm:aspect-[4/3] sm:w-40">
                <Image
                  src={post.metadata.image}
                  alt={post.metadata.imageAlt ?? ""}
                  fill
                  sizes="(min-width: 640px) 160px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default PostList;
