import type { StrapiMedia } from '@/types/cms';

const MEDIA_HOST = (process.env.NEXT_PUBLIC_STRAPI_URL ?? process.env.STRAPI_URL ?? 'http://localhost:1337').replace(/\/$/, '');

export function mediaUrl(media?: StrapiMedia | null) {
  const item = media?.data ?? media;
  if (!item?.url) return undefined;
  return item.url.startsWith('http') ? item.url : `${MEDIA_HOST}${item.url}`;
}
