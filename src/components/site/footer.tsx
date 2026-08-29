import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { SiteSettings } from "@/types/cms";
import { SocialLinks } from "./social-links";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-(--footer-bg) text-(--footer-ink)">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1.85fr] lg:gap-20">
          <div>
            <span className="font-serif text-3xl font-bold text-(--footer-header)">
              {settings.logoText}
            </span>
            <p className="mt-4 max-w-sm text-sm leading-7 text-(--footer-muted)">
              {settings.tagline}
            </p>
            <div className="mt-8 space-y-3 text-sm text-(--footer-muted)">
              {settings.address ? (
                <p className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-(--footer-accent)" />
                  {settings.address}
                </p>
              ) : null}
              {settings.phone ? (
                <a
                  className="flex gap-3 transition hover:text-white"
                  href={`tel:${settings.phone.replace(/\s/g, "")}`}>
                  <Phone className="size-4 shrink-0 text-(--footer-accent)" />
                  {settings.phone}
                </a>
              ) : null}
              {settings.email ? (
                <a
                  className="flex gap-3 transition hover:text-white"
                  href={`mailto:${settings.email}`}>
                  <Mail className="size-4 shrink-0 text-(--footer-accent)" />
                  {settings.email}
                </a>
              ) : null}
            </div>
            {/* Social Icons Section */}
            {settings.socialLinks && settings.socialLinks.length > 0 && (
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Follow Us
                </p>
                <SocialLinks links={settings.socialLinks} />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {settings.footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-(--footer-header)">
                  {group.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-(--footer-muted) transition hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-(--footer-header) sm:flex-row sm:items-center sm:justify-between">
          <p>{settings.copyright}</p>
          {settings.emergencyLabel && settings.emergencyPhone ? (
            <a
              href={`tel:${settings.emergencyPhone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-(--footer-accent)">
              {settings.emergencyLabel}
              <ArrowUpRight className="size-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
