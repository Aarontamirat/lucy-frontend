"use client";

export default function Loading() {
  return (
    <div
      className="flex min-h-screen w-full flex-col items-center justify-center bg-(--surface) transition-colors duration-300"
      aria-label="Loading content">
      {/* Central Interactive Motion Assembly */}
      <div className="relative flex items-center justify-center">
        {/* 1. High-Contrast Radar Pulse Waves */}
        <div className="absolute size-24 rounded-full border-2 border-(--action)/40 bg-(--action)/10 animate-ping pointer-events-none" />

        {/* 2. Sharp Structural Crosshair Ticks (Higher opacity & thicker) */}
        <div className="absolute size-24 pointer-events-none opacity-60">
          <span className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-2.5 bg-(--action) rounded-full" />
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[2px] h-2.5 bg-(--action) rounded-full" />
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] w-2.5 bg-(--action) rounded-full" />
          <span className="absolute right-0 top-1/2 -translate-y-1/2 h-[2px] w-2.5 bg-(--action) rounded-full" />
        </div>

        {/* 3. Outer Track Guide (Thicker & brighter border) */}
        <div className="absolute size-18 rounded-full border-2 border-(--ink)/15 dark:border-white/20 pointer-events-none" />

        {/* 4. Primary Spinning Arc + Overlying Lead Capsule */}
        <div className="relative size-18 rounded-full border-[3px] border-transparent border-t-(--action) border-r-(--action)/80 z-10 animate-spin">
          {/* Overlying Lead Capsule with Vivid Glow */}
          <div className="absolute -top-[6px] left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
            <span className="size-3 rounded-full bg-(--action) shadow-[0_0_14px_var(--action)] ring-2 ring-(--surface)" />
          </div>
        </div>

        {/* 5. Middle Gyroscope Ring (Thicker dashed stroke & higher contrast) */}
        <div
          className="absolute size-12 rounded-full border-2 border-dashed border-(--ink-muted)/60 dark:border-white/40 z-0 animate-spin"
          style={{ animationDirection: "reverse", animationDuration: "3s" }}
        />

        {/* 6. Inner Gyroscope Ring (Dotted Rapid Spinner with higher opacity) */}
        <div
          className="absolute size-8 rounded-full border-2 border-dotted border-(--action)/70 animate-spin"
          style={{ animationDuration: "4s" }}
        />

        {/* 7. Center Multi-Layer Glowing Core */}
        <div className="absolute flex items-center justify-center z-10">
          {/* Core Halo Glow */}
          <div className="absolute size-6 rounded-full bg-(--action)/50 blur-sm animate-pulse" />

          {/* Solid Core Dot */}
          <div className="size-3.5 rounded-full bg-(--action) ring-2 ring-(--surface) shadow-md shadow-(--action)/60 animate-pulse" />
        </div>
      </div>

      {/* Modern Status Text & High-Contrast Progress Sheen */}
      <div className="mt-10 flex flex-col items-center gap-3">
        <p className="text-xs font-black uppercase tracking-[0.35em] text-(--ink) animate-pulse">
          Loading...
        </p>

        {/* Sub-Track Gradient Scanner Sheen */}
        <div className="h-[3px] w-24 overflow-hidden rounded-full bg-(--ink)/10 dark:bg-white/10 relative">
          <div className="h-full w-full bg-gradient-to-r from-transparent via-(--action) to-transparent animate-pulse" />
        </div>
      </div>
    </div>
  );
}
