import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  getContentPage,
  getFormConfiguration,
  getSiteSettings,
} from "@/lib/strapi";
import { pageMetadata } from "@/lib/metadata";
import { mediaUrl } from "@/lib/media";
import { Reveal } from "@/components/motion/reveal";
import { CmsForm } from "@/components/forms/cms-form";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getContentPage("contact");
  return page ? pageMetadata(page.seo, page.title, page.summary) : {};
}

export default async function ContactPage() {
  const [page, form, settings] = await Promise.all([
    getContentPage("contact"),
    getFormConfiguration("contact-request"),
    getSiteSettings(),
  ]);

  if (!page) return null;

  const bgImage = page.heroImage ? mediaUrl(page.heroImage) : null;

  return (
    <>
      {/* Immersive Inner Page Hero Section */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden bg-[var(--ink)] py-20 lg:py-28">
        {/* Background Image / Premium Fallback Background */}
        {bgImage ? (
          <div className="absolute inset-0 w-full h-full z-0">
            <Image
              src={bgImage}
              alt={page.title}
              fill
              priority
              className="object-cover object-center transform scale-102 transition-transform duration-1000"
            />
            {/* Cinematic Overlay Mask for absolute legibility and typography contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
          </div>
        ) : (
          <div className="absolute inset-0 w-full h-full z-0 bg-[radial-gradient(circle_at_30%_30%,#1a365d,var(--ink))]">
            <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
          </div>
        )}

        {/* Hero Content Layer */}
        <div className="shell relative z-10 w-full text-white">
          <div className="max-w-3xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                Get In Touch
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-5 font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.15]">
                {page.title}
              </h1>
            </Reveal>

            {page.summary ? (
              <Reveal delay={0.2}>
                <p className="mt-5 text-base md:text-lg leading-relaxed text-white/80 max-w-2xl font-light">
                  {page.summary}
                </p>
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      {/* Modernized Contact Information & Form Workspace */}
      <section className="shell grid gap-12 py-24 lg:grid-cols-[.78fr_1.22fr] lg:gap-16 lg:py-32 items-start">
        {/* Head Office Info Aside */}
        <Reveal>
          <aside className="rounded-3xl bg-[var(--surface-muted)] border border-[var(--border)] p-8 shadow-sm lg:sticky lg:top-24">
            <h2 className="font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
              {settings?.headOfficeName || "Head Office"}
            </h2>
            <div className="mt-4 h-1 w-12 rounded-full bg-[var(--action)]" />

            <div className="mt-8 space-y-5 text-sm leading-6 text-[var(--ink-muted)] font-medium">
              {settings?.address ? (
                <p className="flex gap-4 items-start">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--action)]/10 text-[var(--action)] mt-0.5">
                    <MapPin className="size-3.5" />
                  </span>
                  <span className="text-[var(--ink)]">{settings.address}</span>
                </p>
              ) : null}

              {settings?.phone ? (
                <a
                  href={`tel:${settings.phone.replace(/\s/g, "")}`}
                  className="flex gap-4 items-center group text-[var(--ink)] transition-colors hover:text-[var(--action)]">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--action)]/10 text-[var(--action)] group-hover:bg-[var(--action)] group-hover:text-white transition-colors">
                    <Phone className="size-3.5" />
                  </span>
                  <span className="font-semibold">{settings.phone}</span>
                </a>
              ) : null}

              {settings?.email ? (
                <a
                  href={`mailto:${settings.email}`}
                  className="flex gap-4 items-center group text-[var(--ink)] transition-colors hover:text-[var(--action)]">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--action)]/10 text-[var(--action)] group-hover:bg-[var(--action)] group-hover:text-white transition-colors">
                    <Mail className="size-3.5" />
                  </span>
                  <span className="font-semibold break-all">
                    {settings.email}
                  </span>
                </a>
              ) : null}
            </div>
          </aside>
        </Reveal>

        {/* Dynamic Form Card Wrapper */}
        {form ? (
          <Reveal delay={0.1} className="w-full">
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 md:p-10 shadow-xl transition-all duration-300 hover:shadow-2xl">
              <div className="mb-8">
                <h3 className="text-xl font-bold tracking-tight text-[var(--ink)]">
                  Send us a Message
                </h3>
                <p className="text-xs text-[var(--ink-muted)] mt-1">
                  Fill out the fields below and our team will get back to you
                  shortly.
                </p>
              </div>
              <CmsForm form={form} />
            </div>
          </Reveal>
        ) : null}
      </section>
    </>
  );
}
