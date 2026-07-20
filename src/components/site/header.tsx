'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { SiteSettings } from '@/types/cms';
import { mediaUrl } from '@/lib/media';
import { ThemeToggle } from './theme-toggle';

export function Header({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false);
  const logo = mediaUrl(settings.logo);

  return <header className="sticky top-0 z-50 border-b border-[var(--header-border)] bg-[color:var(--header-bg)] backdrop-blur-xl">
    <div className="shell flex h-[72px] items-center justify-between gap-4">
      <Link href="/" aria-label={settings.siteName} className="group flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]">
        {logo ? <Image src={logo} alt="" width={144} height={36} className="h-9 w-auto" /> : <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-xl bg-[var(--action)] font-serif text-xl font-bold text-white">{settings.logoText.slice(0, 1)}</span>}
        <span className="leading-none"><span className="block font-serif text-xl font-bold tracking-tight text-[var(--ink)]">{settings.logoText}</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--ink-muted)]">Insurance</span></span>
      </Link>

      <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
        {settings.primaryNavigation.map((menu) => <div key={menu.label} className="group relative">
          <Link href={menu.href} className="inline-flex h-10 items-center gap-1 rounded-lg px-3 text-sm font-semibold text-[var(--ink)] outline-none transition hover:text-[var(--action)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]">{menu.label}{menu.items?.length ? <ChevronDown className="size-3.5" aria-hidden="true" /> : null}</Link>
          {menu.items?.length ? <div className="invisible absolute left-0 top-full w-64 translate-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 opacity-0 shadow-[var(--menu-shadow)] transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
            {menu.items.map((item) => <Link key={item.href} href={item.href} className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--ink-muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]">{item.label}</Link>)}
          </div> : null}
        </div>)}
      </nav>

      <div className="flex items-center gap-1"><ThemeToggle /><button type="button" className="inline-flex size-11 items-center justify-center rounded-full text-[var(--ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X className="size-5" /> : <Menu className="size-5" />}</button></div>
    </div>
    <AnimatePresence>{open ? <motion.nav id="mobile-navigation" aria-label="Mobile navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] lg:hidden"><div className="shell space-y-1 py-4">{settings.primaryNavigation.map((menu) => <div key={menu.label} className="rounded-xl border border-[var(--border)] p-2"><Link href={menu.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold text-[var(--ink)]">{menu.label}</Link>{menu.items?.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-[var(--ink-muted)]">{item.label}</Link>)}</div>)}</div></motion.nav> : null}</AnimatePresence>
  </header>;
}
