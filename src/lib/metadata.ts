import type { Metadata } from 'next';
import type { Seo } from '@/types/cms';
import { mediaUrl } from '@/lib/media';

export function pageMetadata(seo: Seo | undefined, title: string, description?: string): Metadata {
  const resolvedTitle = seo?.metaTitle ?? title;
  const resolvedDescription = seo?.metaDescription ?? description;
  const shareImage = mediaUrl(seo?.shareImage);
  return { title: resolvedTitle, description: resolvedDescription, alternates: seo?.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined, robots: seo?.noIndex ? { index: false, follow: false } : undefined, openGraph: { title: resolvedTitle, description: resolvedDescription, images: shareImage ? [shareImage] : undefined }, twitter: { card: 'summary_large_image', title: resolvedTitle, description: resolvedDescription, images: shareImage ? [shareImage] : undefined } };
}
