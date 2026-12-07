# dylexBenji — portfolio & blog

Personal site built with Next.js 14 (App Router), Tailwind CSS and MDX.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure

```
src/
  app/                    routes only
    page.tsx              home page
    blog/                 /blog and /blog/[slug]
    layout.tsx, globals.css, sitemap.ts, not-found.tsx, loading.tsx
  components/
    home/                 hero, about, projects, certifications
    blog/                 post-list, mdx (components available in posts), media-carousel
    layout/               nav, footer, theme provider + toggle
    ui/                   small shared pieces (project-card, section-heading, social-links)
  content/blog/           blog posts (.mdx)
  data/portfolio.ts       projects, certificates, socials, stack, site info
  lib/                    posts.ts (reads posts), utils.ts
public/                   images (projects/, certificates/, blogImages/)
```

## Editing content

- **Projects / certificates / socials / stack:** edit `src/data/portfolio.ts` and put any image in `public/`.
- **New blog post:** add `src/content/blog/<slug>.mdx` with frontmatter:

  ```mdx
  ---
  title: Post title
  publishedAt: 2025-01-31
  summary: One or two sentences shown in the post list.
  image: /blogImages/cover.jpg
  imageAlt: Description of the cover
  ---
  ```

### Components you can use in posts

| Component | Example |
| --- | --- |
| `Carousel` | `<Carousel slides={[{ src: "/blogImages/a.jpg", caption: "..." }, { src: "https://youtu.be/VIDEO_ID" }, { src: "/videos/clip.mp4" }]} />` — images, video files and YouTube links; type is detected from `src` |
| `EditNote` | `<EditNote date="2025-06-01">Update text…</EditNote>` |
| `ExternalLink` | `<ExternalLink href="https://...">text</ExternalLink>` |
| `BlogHeaderImage` | cover image inside a sized `relative` wrapper |
| `Code` | `<Code>{`ssh admin@host`}</Code>` (fenced ``` blocks are highlighted too) |
| `Table` | `<Table data={{ headers: ["A", "B"], rows: [["1", "2"]] }} />` |
| `Hr` | section divider |
