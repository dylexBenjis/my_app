import Link from "next/link";
import Image, { type ImageProps } from "next/image";
import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import { highlight } from "sugar-high";
import React from "react";
import MediaCarousel from "./media-carousel";

/* ---------- helpers ---------- */

/** Pull plain text out of any React children (strings, <strong>, <code>, arrays...). */
function textOf(node: React.ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return textOf(node.props.children);
  }
  return "";
}

function slugify(str: string) {
  return str
    .toLowerCase()
    .trim()
    .replace(/&/g, "-and-")
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/-{2,}/g, "-")
    .replace(/^-|-$/g, "");
}

const isExternal = (href: string) => /^https?:\/\//.test(href);

/* ---------- components available in posts ---------- */

function Table({ data }: { data: { headers: string[]; rows: React.ReactNode[][] } }) {
  return (
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            {data.headers.map((header, i) => (
              <th key={i}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Used for every markdown link: internal links use next/link, external ones open in a new tab. */
function CustomLink({ href = "", children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-brand no-underline hover:underline"
    >
      {children}
    </a>
  );
}

/** Cover image; place it inside a sized, `relative` wrapper in the post. */
function BlogHeaderImage({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority
      sizes="(max-width: 640px) 100vw, 400px"
      className="m-0 rounded-xl object-cover shadow-xl"
    />
  );
}

function RoundedImage({ alt = "", className, ...props }: ImageProps) {
  return <Image alt={alt} className={`rounded-xl ${className ?? ""}`} {...props} />;
}


/**
 * Callout for updates added after a post was published.
 * Usage: <EditNote date="2025-06-01">Text...</EditNote>  (date is optional)
 */
function EditNote({
  title = "Edit",
  date,
  children,
}: {
  title?: string;
  date?: string;
  children: React.ReactNode;
}) {
  return (
    <aside
      role="note"
      className="not-prose my-8 rounded-xl border border-amber-500/30 bg-amber-500/[0.07] px-5 py-4 text-sm leading-relaxed"
    >
      <div className="mb-1.5 flex items-center gap-2 font-semibold text-amber-700 dark:text-amber-400">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
        {title}
        {date && (
          <span className="font-mono text-xs font-normal text-muted-foreground">
            · {new Date(`${date}T00:00:00`).toLocaleDateString("en-us", { month: "short", day: "numeric", year: "numeric" })}
          </span>
        )}
      </div>
      <div className="text-foreground/90 [&_a]:text-brand [&_a]:underline [&_p]:m-0">{children}</div>
    </aside>
  );
}

function Hr() {
  return <hr className="my-10 border-border" />;
}

/**
 * Syntax-highlighted code. Works for `<Code>{`...`}</Code>` in posts, for
 * fenced ``` blocks and for inline `code`.
 */
function Code({ children, className }: { children?: React.ReactNode; className?: string }) {
  const source = textOf(children);
  return <code className={className} dangerouslySetInnerHTML={{ __html: highlight(source) }} />;
}

function createHeading(level: 1 | 2 | 3 | 4 | 5 | 6) {
  const Tag = `h${level}` as const;
  const Heading = ({ children }: { children?: React.ReactNode }) => {
    const slug = slugify(textOf(children));
    return (
      <Tag id={slug} className="group relative">
        <a
          href={`#${slug}`}
          aria-label="Link to this section"
          className="absolute -left-6 top-0 hidden pr-2 font-normal text-muted-foreground no-underline opacity-0 transition-opacity group-hover:opacity-100 sm:inline"
        >
          #
        </a>
        {children}
      </Tag>
    );
  };
  Heading.displayName = `Heading${level}`;
  return Heading;
}

const components = {
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  a: CustomLink,
  code: Code,
  Image: RoundedImage,
  customLink: CustomLink,
  ExternalLink,
  Code,
  Table,
  BlogHeaderImage,
  Hr,
  EditNote,
  // <Carousel slides={[{ src: "/img.jpg", caption: "..." }, { src: "https://youtu.be/..." }]} />
  Carousel: MediaCarousel,
  CarouselImages: MediaCarousel, // older name, kept so existing posts keep working
};

export function CustomMDX(props: MDXRemoteProps) {
  return (
    <MDXRemote
      {...props}
      // Posts are our own files, so allow JSX expressions like <Carousel slides={[...]} />.
      // next-mdx-remote still blocks dangerous ones (eval, process, ...).
      options={{ ...props.options, blockJS: false }}
      components={{ ...components, ...(props.components || {}) } as MDXRemoteProps["components"]}
    />
  );
}
