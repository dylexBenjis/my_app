import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/hero";
import About from "@/components/home/about";
import Projects from "@/components/home/projects";
import Certifications from "@/components/home/certifications";
import PostList from "@/components/blog/post-list";
import SectionHeading from "@/components/ui/section-heading";
import { site } from "@/data/portfolio";

// Re-render daily so the footer year stays current
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Certifications />

      <section id="writing" className="container-page scroll-mt-24 py-16">
        <SectionHeading
          eyebrow="Writing"
          title="Latest from the blog"
          description="I document my experiments and anything I find fascinating."
          action={
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              All posts
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        />
        <PostList limit={2} />
      </section>

      <section className="container-page py-16">
        <div className="relative overflow-hidden rounded-3xl border bg-card/60 px-6 py-14 text-center backdrop-blur sm:px-12">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(40rem_20rem_at_50%_120%,hsl(var(--brand)/0.18),transparent)]"
          />
          <h2 className="section-title text-balance">Let&apos;s build something together</h2>
          <p className="mx-auto mt-3 max-w-lg text-pretty text-muted-foreground">
            Have a project, a network that needs sorting out, or just want to say hi? My inbox is
            open.
          </p>
          <Link
            href={`mailto:${site.email}`}
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            {site.email}
          </Link>
        </div>
      </section>
    </>
  );
}
