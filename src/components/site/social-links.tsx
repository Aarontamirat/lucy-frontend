import Link from "next/link";
import { LinkItem } from "@/types/cms";
import { DynamicIcon } from "@/components/site/dynamic-icon";

interface SocialLinksProps {
  links?: LinkItem[];
  className?: string;
}

export function SocialLinks({ links, className = "" }: SocialLinksProps) {
  if (!links || links.length === 0) return null;

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {links.map((link, index) => (
        <Link
          key={link.href || index}
          href={link.href}
          target={link.external !== false ? "_blank" : "_self"}
          rel={link.external !== false ? "noopener noreferrer" : undefined}
          aria-label={link.label}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-all hover:bg-emerald-500 hover:text-white">
          <DynamicIcon name={link.icon} className="h-4 w-4" />
        </Link>
      ))}
    </div>
  );
}
