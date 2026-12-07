// Single source of truth for portfolio content.
// To add a project or certificate, append an entry below and drop its image in /public.

export type ProjectCategory = "fullstack" | "networking";

export type Project = {
  title: string;
  description: string;
  image: string;
  category: ProjectCategory;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
};

export type Certificate = {
  title: string;
  issuer: string;
  image: string;
  issued: number;
  /** Year the certificate expires. Leave out if it never expires. */
  expires?: number;
  url: string;
};

export const site = {
  name: "Benjamin Chukwudile",
  handle: "dylexBenji",
  role: "IT Specialist & Full-Stack Developer",
  location: "Lagos, Nigeria",
  email: "benjichukwudile@gmail.com",
  url: "https://dylexbenji.vercel.app",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/dylexBenjis", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/benjamin-chukwudile-56164b1b3/",
    icon: "linkedin",
  },
  { label: "X (Twitter)", href: "https://twitter.com/dylexbenji", icon: "x" },
  { label: "Instagram", href: "https://www.instagram.com/_dylexbenjis/", icon: "instagram" },
  { label: "Threads", href: "https://www.threads.net/@_dylexbenjis", icon: "threads" },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCnWtQg6qkHjREjELCelAfzA",
    icon: "youtube",
  },
  { label: "Facebook", href: "https://facebook.com/benji.tentacion", icon: "facebook" },
] as const;

export const projects: Project[] = [
  {
    title: "Mbelu Consulting",
    description:
      "Website for a real-estate surveying, valuation and consulting firm, presenting their services and making it easy for clients to get in touch.",
    image: "/projects/mbelu-consulting.png",
    category: "fullstack",
    tags: ["Next.js", "React", "Tailwind CSS"],
    repoUrl: "https://github.com/dylexBenjis/mbeluconsulting_app",
    liveUrl: "https://mbeluconsulting.mceastcourt.com.ng/",
  },
  {
    title: "SolarEnergy Estimator",
    description:
      "A simple tool that estimates the panels, batteries and inverter size needed for a solar power setup from your load.",
    image: "/projects/solar-estimator.png",
    category: "fullstack",
    tags: ["React", "JavaScript"],
    repoUrl: "https://github.com/dylexBenjis/solar-calc",
    liveUrl: "https://solar-calc-delta.vercel.app/",
  },
  {
    title: "ForecastApp",
    description:
      "Single-page weather forecast app using the Visual Crossing forecast API and IP geolocation to show local conditions.",
    image: "/projects/forecast-app.png",
    category: "fullstack",
    tags: ["JavaScript", "REST APIs"],
    repoUrl: "https://github.com/dylexBenjis/weatherApp",
    liveUrl: "https://forecastapp.pages.dev/",
  },
  {
    title: "MikroTik CHR on Oracle Cloud",
    description:
      "Deployed a MikroTik Cloud Hosted Router on Oracle Cloud's free tier, with a full write-up of the setup.",
    image: "/projects/mikrotik.jpg",
    category: "networking",
    tags: ["MikroTik", "RouterOS", "Oracle Cloud"],
    liveUrl: "/blog/Installing_Mikrotik_Cloud_Hosted_Router_on_Oracle_Cloud",
  },
];

export const certificates: Certificate[] = [
  {
    title: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "MikroTik",
    image: "/certificates/mtcna.png",
    issued: 2023,
    expires: 2026,
    url: "https://mikrotik.com/training/certificates/b272499cd3c002e2143f",
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    image: "/certificates/freecodecamp-js.png",
    issued: 2024,
    url: "https://www.freecodecamp.org/certification/dylexBenji/javascript-algorithms-and-data-structures-v8",
  },
];

export const stack = [
  {
    group: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    group: "Web",
    items: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "MongoDB"],
  },
  {
    group: "Networking & Cloud",
    items: ["MikroTik / RouterOS", "Routing", "Wireless", "VPN", "Oracle Cloud", "Vercel"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "Linux", "Cloudflare"],
  },
];
