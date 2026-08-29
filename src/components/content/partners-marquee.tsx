"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { mediaUrl } from "@/lib/media";
import type { Partner } from "@/types/cms";

interface PartnersMarqueeProps {
  partners: Partner[];
  title?: string;
}

export function PartnersMarquee({
  partners,
  title = "Trusted by Industry Leaders & Strategic Partners",
}: PartnersMarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);

  if (!partners || partners.length === 0) return null;

  // Multiply items to ensure seamless infinite looping across all screen sizes
  const repeatCount = partners.length < 6 ? 4 : 2;
  const marqueeItems = Array.from({ length: repeatCount }).flatMap(
    () => partners,
  );

  return (
    <section className="grid gap-2 sm:gap-4 lg:gap-5 mt-28 py-16 bg-(--surface) overflow-hidden">
      {/* Section Header Title */}
      {title ? (
        <div className="shell mb-10 text-center">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[var(--ink-muted)]">
            {title}
          </p>
        </div>
      ) : null}

      {/* Outer Marquee Container with hover state listeners */}
      <div
        className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}>
        {/* Animated Track - Direct inline style overrides animation-play-state reliably */}
        <div
          className="flex w-max animate-marquee gap-0 sm:gap-6 md:gap-8 items-center"
          style={{ animationPlayState: isPaused ? "paused" : "running" }}>
          {marqueeItems.map((partner, idx) => {
            const logoUrl = partner.logo ? mediaUrl(partner.logo) : null;

            const cardContent = (
              <div className="group/card  flex flex-col items-center justify-center py-4 sm:py-5 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-black/5 shrink-0 min-w-37.5 sm:min-w-45">
                {/* Partner Logo */}
                <div className="relative h-7 w-18 sm:w-36 flex items-center justify-center filter grayscale-80 opacity-85 transition-all duration-300 group-hover/card:grayscale-0 group-hover/card:opacity-100 group-hover/card:scale-105">
                  {logoUrl ? (
                    <Image
                      src={logoUrl}
                      alt={partner.logo?.alternativeText || partner.name}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 112px, 144px"
                    />
                  ) : (
                    <span className="text-sm font-bold text-(--ink)">
                      {partner.name}
                    </span>
                  )}
                </div>

                {/* Partner Name */}
                <span className="hidden sm:block mt-3 text-[11px] sm:text-xs font-semibold tracking-wide text-[var(--ink-muted)] transition-colors duration-300 group-hover/card:text-[var(--ink)] text-center line-clamp-1">
                  {partner.name}
                </span>
              </div>
            );

            return partner.websiteUrl ? (
              <Link
                key={`${partner.documentId || idx}-${idx}`}
                href={partner.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={partner.name}
                className="shrink-0 transition-transform duration-300">
                {cardContent}
              </Link>
            ) : (
              <div
                key={`${partner.documentId || idx}-${idx}`}
                className="shrink-0">
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
