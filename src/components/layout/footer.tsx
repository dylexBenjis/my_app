import React from "react";
import Link from "next/link";
import SocialLinks from "@/components/ui/social-links";
import { site } from "@/data/portfolio";

const Footer = () => {
  return (
    <footer className="mt-24 border-t">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {site.name}. Built with{" "}
          <Link
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            Next.js
          </Link>
          .
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
};

export default Footer;
