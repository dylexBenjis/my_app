import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import SectionHeading from "@/components/ui/section-heading";
import { certificates } from "@/data/portfolio";

function Certifications() {
  return (
    <section id="certifications" className="container-page scroll-mt-24 py-16">
      <SectionHeading
        eyebrow="Credentials"
        title="Certifications"
        description="Formal training that backs up the hands-on work."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {certificates.map((cert) => (
          <Link
            key={cert.title}
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex gap-5 rounded-2xl border bg-card/60 p-4 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5"
          >
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl border bg-muted">
              <Image
                src={cert.image}
                alt={`${cert.title} certificate`}
                fill
                sizes="96px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <BadgeCheck className="h-4 w-4 text-brand" />
                {cert.issuer}
              </div>
              <h3 className="mt-1.5 font-semibold leading-snug tracking-tight">{cert.title}</h3>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                <span className="font-mono text-xs text-muted-foreground">
                  {cert.issued} – {cert.expires ?? "No expiry"}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
