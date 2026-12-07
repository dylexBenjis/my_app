import React from "react";
import { Code2, Globe, Network, Wrench } from "lucide-react";
import SectionHeading from "@/components/ui/section-heading";
import { certificates, projects, stack } from "@/data/portfolio";

const groupIcons = [Code2, Globe, Network, Wrench];

const highlights = [
  { value: `${projects.length}`, label: "Featured projects" },
  { value: `${certificates.length}`, label: "Certifications" },
  { value: "Web + Networks", label: "Software & infrastructure" },
];

const About = () => {
  return (
    <section id="about" className="container-page scroll-mt-24 py-16">
      <SectionHeading
        eyebrow="About"
        title="Bridging software and infrastructure"
        description="I work across the whole stack, from the application interface down to the physical layer. Here's what I work with day to day."
      />

      <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {highlights.map((h) => (
          <div key={h.label} className="rounded-2xl border bg-card/60 p-5 backdrop-blur">
            <div className="text-2xl font-semibold tracking-tight">{h.value}</div>
            <div className="mt-1 text-sm text-muted-foreground">{h.label}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {stack.map((group, i) => {
          const Icon = groupIcons[i % groupIcons.length];
          return (
            <div
              key={group.group}
              className="group rounded-2xl border bg-card/60 p-6 backdrop-blur transition-colors hover:border-brand/40"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <h3 className="font-medium">{group.group}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border bg-background px-3 py-1 text-sm text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default About;
