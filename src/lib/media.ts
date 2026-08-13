// lib/media.ts
import type { StrapiMedia } from "@/types/cms";

const MEDIA_HOST = (
  process.env.NEXT_PUBLIC_STRAPI_URL ??
  process.env.STRAPI_URL ??
  "http://localhost:1337"
).replace(/\/$/, "");

export function mediaUrl(media?: StrapiMedia | null) {
  const item = Array.isArray(media?.data)
    ? media?.data[0]
    : (media?.data ?? media);
  if (!item?.url) return undefined;
  return item.url.startsWith("http") ? item.url : `${MEDIA_HOST}${item.url}`;
}

// Added helper for handling multiple media uploads
export function mediaUrls(
  media?: StrapiMedia | StrapiMedia[] | null,
): string[] {
  if (!media) return [];

  const rawItems = Array.isArray(media)
    ? media
    : Array.isArray(media.data)
      ? media.data
      : media.data
        ? [media.data]
        : [];

  return rawItems
    .map((item: any) => {
      const url = item?.attributes?.url || item?.url;
      if (!url) return null;
      return url.startsWith("http") ? url : `${MEDIA_HOST}${url}`;
    })
    .filter((url): url is string => Boolean(url));
}
