// components/content/hero-carousel.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface HeroCarouselProps {
  images: string[];
  alt: string;
  interval?: number;
}

export function HeroCarousel({
  images,
  alt,
  interval = 5000,
}: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  if (!images.length) return null;

  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
      {images.map((src, index) => {
        const isFirst = index === 0;
        const isActive = index === currentIndex;

        return (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}>
            <Image
              src={src}
              alt={`${alt} ${index + 1}`}
              fill
              // Fix LCP warning and ensure immediate render for the initial image
              priority={isFirst}
              loading={isFirst ? "eager" : "lazy"}
              sizes="100vw"
              className="object-cover object-center transform scale-105 transition-transform duration-1000"
            />
          </div>
        );
      })}

      {/* Slide Dots Indicator */}
      {images.length > 1 && (
        <div className="absolute bottom-6 right-8 z-20 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-8 bg-white"
                  : "w-2 bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Cinematic Overlay Mask */}
      <div className="absolute lg:inset-0 lg:bg-linear-to-r lg:from-black/80 lg:via-black/70 lg:to-transparent lg:mix-blend-multiply" />
      <div className="absolute lg:inset-0 lg:bg-linear-to-t lg:from-black/50 lg:via-transparent lg:to-black/30" />
    </div>
  );
}
