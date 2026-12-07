import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaThreads,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { socials } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const icons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  instagram: FaInstagram,
  threads: FaThreads,
  youtube: FaYoutube,
  facebook: FaFacebook,
};

type Props = {
  className?: string;
  /** Limit how many links are shown (in the order defined in data). */
  limit?: number;
};

export default function SocialLinks({ className, limit }: Props) {
  const list = limit ? socials.slice(0, limit) : socials;
  return (
    <ul className={cn("flex flex-wrap items-center gap-1", className)}>
      {list.map(({ label, href, icon }) => {
        const Icon = icons[icon];
        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
