import { ArrowRight, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import SocialLinks from "@/components/ui/social-links";
import { site } from "@/data/portfolio";

const Hero = () => {
  return (
    <section className="container-page pb-16 pt-32 sm:pt-40">
      <div className="flex flex-col-reverse items-start gap-12 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Based in {site.location}
          </div>

          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
            Hi, I&apos;m Benjamin.
            <span className="block bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
              {site.role}.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Engineering and computers have always been my thing. I build web apps with React and
            Next.js, and I work hands-on with networks: wireless, routing, VPNs and cloud-hosted
            infrastructure.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`mailto:${site.email}`}
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </Link>
            <Link
              href="#projects"
              className="group inline-flex h-11 items-center gap-2 rounded-full border bg-background/60 px-6 text-sm font-medium backdrop-blur transition-colors hover:bg-secondary"
            >
              View projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <SocialLinks className="-ml-2 mt-6" />
        </div>

        <div className="relative shrink-0 animate-fade-up [animation-delay:150ms]">
          <div
            aria-hidden
            className="absolute -inset-4 rounded-full bg-gradient-to-tr from-brand/30 via-transparent to-indigo-500/30 blur-2xl"
          />
          <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-background shadow-2xl ring-1 ring-border sm:h-56 sm:w-56">
            <Image
              src="/pic.png"
              alt="Portrait of Benjamin Chukwudile"
              fill
              sizes="(min-width: 640px) 224px, 144px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
