"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SiteSettings } from "@/types/cms";
import { mediaUrl } from "@/lib/media";
import { ThemeToggle } from "./theme-toggle";

export function Header({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const logo = mediaUrl(settings.logo);

  useEffect(() => {
    const handleScroll = () => {
      // Set scrolled state true when scrolled past 20px
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? " bg-(--header-bg)/80 backdrop-blur-md shadow-sm"
          : " bg-transparent"
      }`}>
      <div className="shell flex h-18 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={settings.siteName}
          className="group flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-(--focus-ring)">
          {logo ? (
            <Image
              src={logo}
              alt="Company Logo"
              width={140}
              height={10} // Acts as aspect-ratio fallback for Next.js layout reservation
              style={{ height: "auto" }}
              priority
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex size-9 items-center justify-center rounded-xl bg-(--action) font-serif text-xl font-bold text-white">
              {settings.logoText.slice(0, 1)}
            </span>
          )}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex">
          {settings.primaryNavigation.map((menu) => (
            <div key={menu.label} className="group relative">
              <Link
                href={menu.href}
                className={`inline-flex h-10 items-center gap-1 rounded-lg px-3 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-(--focus-ring) ${
                  scrolled
                    ? "text-(--ink) hover:text-(--action)"
                    : "text-white hover:text-(--ink-nav-hover)"
                }`}>
                {menu.label}
                {menu.items?.length ? (
                  <ChevronDown className="size-3.5" aria-hidden="true" />
                ) : null}
              </Link>
              {menu.items?.length ? (
                <div
                  className={`invisible absolute left-0 top-full w-64 translate-y-2 rounded-2xl p-2 opacity-0 ${scrolled || open ? "bg-(--header-bg) backdrop-blur-md shadow-(--menu-shadow)" : "backdrop-blur-md bg-(--header-bg)/1 text-white"} transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100`}>
                  {menu.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3 py-2.5 text-sm font-medium  transition hover:text-(--ink-nav-hover)">
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            className={`inline-flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-(--focus-ring) lg:hidden ${
              scrolled ? "text-(--ink)" : "text-white"
            }`}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-(--border) bg-(--surface) lg:hidden">
            <div className="shell space-y-1 py-4">
              {settings.primaryNavigation.map((menu) => (
                <div
                  key={menu.label}
                  className="rounded-xl border border-(--border) p-2">
                  <Link
                    href={menu.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-(--ink)">
                    {menu.label}
                  </Link>
                  {menu.items?.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-(--ink-muted)">
                      {item.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
