import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { getSiteSettings } from "@/lib/strapi";
import { mediaUrl } from "@/lib/media";
import { siteUrl } from "@/lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const dynamic = "force-dynamic";
export const viewport: Viewport = {
  themeColor: "#071a31",
  colorScheme: "light dark",
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const seo = settings?.seo;
  const title = seo?.metaTitle ?? settings?.siteName ?? "Lucy Insurance";
  const description =
    seo?.metaDescription ??
    settings?.tagline ??
    "Insurance protection for people and businesses.";
  const shareImage = mediaUrl(seo?.shareImage);
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${settings?.siteName ?? "Lucy Insurance"}`,
    },
    description,
    alternates: { canonical: seo?.canonicalUrl ?? "/" },
    openGraph: {
      type: "website",
      locale: "en_ET",
      url: siteUrl,
      siteName: settings?.siteName,
      title,
      description,
      images: shareImage ? [{ url: shareImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: shareImage ? [shareImage] : undefined,
    },
    robots: seo?.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const settings = await getSiteSettings();
  const organizationSchema = settings
    ? {
        "@context": "https://schema.org",
        "@type": ["Organization", "InsuranceAgency"],
        name: settings.siteName,
        url: siteUrl,
        email: settings.email,
        telephone: settings.phone,
        address: settings.address
          ? {
              "@type": "PostalAddress",
              streetAddress: settings.address,
              addressLocality: "Addis Ababa",
              addressCountry: "ET",
            }
          : undefined,
      }
    : null;
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
      data-scroll-behavior="smooth">
      <body>
        <Providers>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          {settings ? (
            <>
              <Header settings={settings} />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer settings={settings} />
            </>
          ) : (
            <main id="main-content" className="flex-1">
              {children}
            </main>
          )}
          {organizationSchema ? (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(organizationSchema).replace(
                  /</g,
                  "\\u003c",
                ),
              }}
            />
          ) : null}
        </Providers>
      </body>
    </html>
  );
}
