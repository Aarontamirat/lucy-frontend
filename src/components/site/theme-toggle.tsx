"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  // Hydration skeleton - perfectly circular and locked size
  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-10 w-10 min-w-10 min-h-10 shrink-0 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
        <span className="size-4 rounded-full bg-current/20 animate-pulse" />
      </div>
    );
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      /* 
        Fixes applied:
        1. h-10 w-10 + min-h-10 min-w-10: Locks explicit width & height
        2. aspect-square: Forces 1:1 ratio 
        3. shrink-0: Prevents flex containers from squeezing width
        4. p-0: Clears button default paddings that cause oval stretching
      */
      className="group relative h-10 w-10 min-h-10 min-w-10 p-0 shrink-0 aspect-square rounded-full border border-black/10 dark:border-white/15 bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 backdrop-blur-md transition-all duration-300 active:scale-95 shadow-sm flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.div
            key="moon"
            initial={{ scale: 0, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="flex items-center justify-center text-amber-300">
            <Moon className="size-4 stroke-[2.2] fill-amber-300/20" />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ scale: 0, rotate: 90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, rotate: -90, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="flex items-center justify-center text-amber-500">
            <Sun className="size-4 stroke-[2.2]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Radial Hover Highlight */}
      <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-amber-400/10 dark:bg-amber-300/10 pointer-events-none" />
    </Button>
  );
}
