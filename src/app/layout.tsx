import type { Metadata, Viewport } from "next";
import "./globals.css";
import Footer from "@/components/layout/footer";
import Nav from "@/components/layout/nav";
import ThemeModeProvider from "@/components/layout/theme-provider";
import { Inter, JetBrains_Mono, Zen_Dots } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { site } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

const zen_dots = Zen_Dots({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-zen-dots",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.handle}`,
  },
  description:
    "IT specialist and full-stack developer in Lagos, Nigeria: networking, cloud and modern web apps with React and Next.js.",
  icons: { icon: "/logo.jpg" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.handle,
    images: ["/pic.png"],
  },
  twitter: { card: "summary", creator: "@dylexbenji" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${mono.variable} ${zen_dots.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen font-sans">
        <ThemeModeProvider>
          <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-glow" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] bg-grid" />
          <Nav />
          <main className="flex min-h-[70vh] flex-col">{children}</main>
          <Footer />
        </ThemeModeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
