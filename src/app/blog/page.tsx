import type { Metadata } from "next";
import PostList from "@/components/blog/post-list";
import React from "react";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on networking, cloud, web development and things I find fascinating.",
};

const Page = () => {
  return (
    <section className="container-page pb-8 pt-32 sm:pt-40">
      <div className="mb-12 max-w-2xl animate-fade-up">
        <p className="section-eyebrow">
          <span className="h-px w-8 bg-brand" />
          Blog
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Writing</h1>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">
          I document my experiments and anything I find fascinating: networking, cloud, web
          development, and the odd engineering rabbit hole.
        </p>
      </div>
      <PostList />
    </section>
  );
};

export default Page;
