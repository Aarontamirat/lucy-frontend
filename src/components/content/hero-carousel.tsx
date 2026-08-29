"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

interface HeroCarouselProps {
  images: string[];
  alt: string;
  interval?: number;
}

export function HeroCarousel({
  images,
  alt,
  interval = 6000,
}: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Swipe threshold (in pixels)
  const minSwipeDistance = 50;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  // Autoplay Timer Effect
  useEffect(() => {
    if (images.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      nextSlide();
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval, isPaused, nextSlide]);

  // Handle Touch Gestures for Mobile
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  if (!images.length) return null;

  return (
    <div
      className="group absolute inset-0 w-full h-full z-0 overflow-hidden select-none bg-black"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}>
      {/* Animated Image Slides */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{
            opacity: { duration: 1.2, ease: [0.4, 0, 0.2, 1] },
            scale: { duration: interval / 1000 + 0.5, ease: "linear" },
          }}
          className="absolute inset-0 w-full h-full">
          <Image
            src={images[currentIndex]}
            alt={`${alt} slide ${currentIndex + 1}`}
            fill
            priority={currentIndex === 0}
            loading={currentIndex === 0 ? "eager" : "lazy"}
            sizes="100vw"
            className="object-cover object-center transform-gpu"
          />
        </motion.div>
      </AnimatePresence>

      {/* Glassmorphic Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-6 top-1/2 -translate-y-1/2 z-20 hidden md:flex items-center justify-center size-12 rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition-all duration-300 opacity-0 group-hover:opacity-100 hover:bg-white/20 hover:scale-110 active:scale-95 shadow-lg">
            <ChevronLeft className="size-6" />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden md:flex items-center justify-center size-12 rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition-all duration-300 opacity-0 group-hover:opacity-100 hover:bg-white/20 hover:scale-110 active:scale-95 shadow-lg">
            <ChevronRight className="size-6" />
          </button>
        </>
      )}

      {/* Interactive Controls & Timer Progress Bar Indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-8 right-6 md:right-12 z-20 flex items-center gap-3 bg-black/30 backdrop-blur-xl border border-white/15 px-4 py-2 rounded-full shadow-2xl">
          {/* Pause / Play State Toggle */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="text-white/70 hover:text-white transition-colors mr-1"
            aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}>
            {isPaused ? (
              <Play className="size-3.5 fill-current" />
            ) : (
              <Pause className="size-3.5 fill-current" />
            )}
          </button>

          {/* Slide Progress Bars */}
          <div className="flex items-center gap-2">
            {images.map((_, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className="relative h-2 rounded-full overflow-hidden transition-all duration-500 bg-white/30 hover:bg-white/50"
                  style={{ width: isActive ? "32px" : "8px" }}>
                  {isActive && (
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-white rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: isPaused ? "100%" : "100%" }}
                      transition={{
                        duration: isPaused ? 0 : interval / 1000,
                        ease: "linear",
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Multi-Layered Cinematic Vignette Overlay */}
      {/* 1. Left Gradient for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent z-10 pointer-events-none" />

      {/* 2. Bottom Gradient for Smooth Section Blend */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-10 pointer-events-none" />

      {/* 3. Subtle Film Grain / Vignette Edge Shading */}
      <div className="absolute inset-0 ring-1 ring-inset ring-black/10 z-10 pointer-events-none" />
    </div>
  );
}
