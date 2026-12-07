"use client";
import React, { useState } from "react";
import SectionHeading from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";
import { projects, type ProjectCategory } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const filters: { value: "all" | ProjectCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "fullstack", label: "Full Stack" },
  { value: "networking", label: "Networking" },
];

const Projects = () => {
  const [active, setActive] = useState<(typeof filters)[number]["value"]>("all");
  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="container-page scroll-mt-24 py-16">
      <SectionHeading
        eyebrow="Work"
        title="Featured projects"
        description="A selection of things I've built and deployed, from client websites to network labs."
        action={
          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex w-fit rounded-full border bg-background/60 p-1 backdrop-blur"
          >
            {filters.map((f) => (
              <button
                key={f.value}
                role="tab"
                aria-selected={active === f.value}
                onClick={() => setActive(f.value)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm transition-colors",
                  active === f.value
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {visible.map((project) => (
          <div key={project.title} className="animate-fade-up">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
