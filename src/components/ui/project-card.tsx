import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "@/data/portfolio";

const categoryLabel: Record<Project["category"], string> = {
  fullstack: "Full Stack",
  networking: "Networking",
};

const isExternal = (url: string) => /^https?:\/\//.test(url);

export function ProjectCard({ project }: { project: Project }) {
  const { title, description, image, category, tags, repoUrl, liveUrl } = project;
  const primaryUrl = liveUrl ?? repoUrl;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card/60 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5">
      <div className="relative aspect-[16/9] overflow-hidden border-b bg-muted">
        <Image
          src={image}
          alt={`Screenshot of ${title}`}
          fill
          sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
          {categoryLabel[category]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight">
          {primaryUrl ? (
            <Link
              href={primaryUrl}
              target={isExternal(primaryUrl) ? "_blank" : undefined}
              rel={isExternal(primaryUrl) ? "noopener noreferrer" : undefined}
              className="after:absolute after:inset-0"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[11px] text-secondary-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-5 flex items-center gap-4 text-sm">
          {liveUrl && (
            <Link
              href={liveUrl}
              target={isExternal(liveUrl) ? "_blank" : undefined}
              rel={isExternal(liveUrl) ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1 font-medium text-foreground hover:text-brand"
            >
              {isExternal(liveUrl) ? "Live site" : "Read write-up"}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
          {repoUrl && (
            <Link
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
            >
              <FaGithub className="h-4 w-4" />
              Source
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
