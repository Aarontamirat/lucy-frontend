import type { MetadataRoute } from 'next';
import { getSitemapContent } from '@/lib/strapi';
import { siteUrl } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { pages, products, articles } = await getSitemapContent();
  const fixedRoutes = ['', '/products', '/claims', '/branches', '/news', '/downloads', '/careers', '/faq', '/contact', '/quote'];
  return [
    ...fixedRoutes.map((path) => ({ url: `${siteUrl}${path}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: path === '' ? 1 : 0.8 })),
    ...pages.map((page) => ({ url: `${siteUrl}/${page.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...products.map((product) => ({ url: `${siteUrl}/products/${product.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...articles.map((article) => ({ url: `${siteUrl}/news/${article.slug}`, lastModified: article.publishedOn, changeFrequency: 'yearly' as const, priority: 0.6 })),
  ];
}
