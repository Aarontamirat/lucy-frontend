import "server-only";

import type {
  Branch,
  Career,
  ContentPage,
  Download,
  Faq,
  FormConfiguration,
  HomePage,
  LeadershipPage,
  NewsArticle,
  Partner,
  Product,
  SiteSettings,
  Testimonial,
} from "@/types/cms";

const STRAPI_URL = (
  process.env.STRAPI_URL ??
  process.env.NEXT_PUBLIC_STRAPI_URL ??
  "http://localhost:1337"
).replace(/\/$/, "");
const REVALIDATE_SECONDS = 300;

const populate = {
  siteSettings:
    "populate[logo]=true&populate[primaryNavigation][populate][items]=true&populate[footerGroups][populate][links]=true&populate[socialLinks]=true&populate[seo][populate][shareImage]=true",
  homePage:
    "populate[hero][populate][image]=true&populate[statistics]=true&populate[productsHeading]=true&populate[whyHeading]=true&populate[whyFeatures]=true&populate[claimsHeading]=true&populate[claimsSteps]=true&populate[testimonialsHeading]=true&populate[newsHeading]=true&populate[faqHeading]=true&populate[branchCta]=true&populate[finalCta]=true&populate[seo][populate][shareImage]=true",
  product: "populate[image]=true&populate[seo][populate][shareImage]=true",
  newsArticle:
    "populate[coverImage]=true&populate[seo][populate][shareImage]=true",
  download: "populate[document]=true",
  page: "populate[heroImage]=true&populate[seo][populate][shareImage]=true&populate[sections][on][content.rich-text]=*&populate[sections][on][content.feature-grid][populate][heading]=*&populate[sections][on][content.feature-grid][populate][features]=*&populate[sections][on][content.callout]=*",
  formConfiguration: "populate[fields]=true",
  leadershipPages:
    "populate[image]=true&populate[seo][populate][shareImage]=true",
  partner: "populate[logo]=true",
};

type StrapiResponse<T> = { data: T | T[] | null; meta?: unknown };
type StrapiEntity<T> = T & { attributes?: T; documentId?: string };

function unwrap<T>(entity: StrapiEntity<T> | null): T | null {
  if (!entity) return null;
  const { attributes, ...rest } = entity;
  return { ...rest, ...(attributes ?? {}) } as T;
}

async function fetchStrapi<T>(path: string) {
  try {
    const response = await fetch(`${STRAPI_URL}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS },
      headers: {
        Accept: "application/json",
      },
    });

    return (await response.json()) as T;
  } catch (err) {
    console.error("Fetch failed:", err);
    throw err;
  }
}

async function getSingle<T>(path: string): Promise<T | null> {
  const response = await fetchStrapi<StrapiResponse<StrapiEntity<T>>>(path);
  return unwrap(response?.data as StrapiEntity<T> | null);
}

async function getCollection<T>(path: string): Promise<T[]> {
  const response = await fetchStrapi<StrapiResponse<StrapiEntity<T>>>(path);
  if (!Array.isArray(response?.data)) return [];
  return response.data
    .map((item) => unwrap(item))
    .filter((item): item is T => Boolean(item));
}

export const getSiteSettings = () =>
  getSingle<SiteSettings>(
    `/api/site-setting?${populate.siteSettings}&status=published`,
  );
export const getHomePage = () =>
  getSingle<HomePage>(`/api/home-page?${populate.homePage}&status=published`);
export const getProducts = () =>
  getCollection<Product>(
    `/api/products?${populate.product}&sort=sortOrder:asc&status=published`,
  );
export const getFeaturedProducts = () =>
  getCollection<Product>(
    `/api/products?${populate.product}&filters[featured][$eq]=true&sort=sortOrder:asc&status=published`,
  );
export const getBranches = () =>
  getCollection<Branch>(
    "/api/branches?sort=sortOrder:asc&status=published&pagination[pageSize]=100",
  );
export const getNews = () =>
  getCollection<NewsArticle>(
    `/api/news-articles?${populate.newsArticle}&sort=publishedOn:desc&status=published`,
  );
export const getFaqs = () =>
  getCollection<Faq>("/api/faqs?sort=sortOrder:asc&status=published");
export const getTestimonials = () =>
  getCollection<Testimonial>(
    "/api/testimonials?filters[featured][$eq]=true&sort=createdAt:desc&status=published",
  );
export const getPartners = () =>
  getCollection<Partner>(`/api/partners?${populate.partner}&status=published`);
export const getDownloads = () =>
  getCollection<Download>(
    `/api/downloads?${populate.download}&sort=publishedOn:desc&status=published`,
  );
export const getCareers = () =>
  getCollection<Career>("/api/careers?sort=deadline:asc&status=published");

export const getLeadershipPages = () =>
  getCollection<LeadershipPage>(
    `/api/leadership-pages?${populate.leadershipPages}&status=published`,
  );

export async function getLeadershipPage(slug: string) {
  const items = await getCollection<LeadershipPage>(
    `/api/leadership-pages?${populate.leadershipPages}&filters[slug][$eq]=${encodeURIComponent(slug)}&status=published`,
  );
  return items[0] ?? null;
}

export async function getProduct(slug: string) {
  const items = await getCollection<Product>(
    `/api/products?${populate.product}&filters[slug][$eq]=${encodeURIComponent(slug)}&status=published`,
  );
  return items[0] ?? null;
}

export async function getNewsArticle(slug: string) {
  const items = await getCollection<NewsArticle>(
    `/api/news-articles?${populate.newsArticle}&filters[slug][$eq]=${encodeURIComponent(slug)}&status=published`,
  );
  return items[0] ?? null;
}

export async function getContentPage(slug: string) {
  const items = await getCollection<ContentPage>(
    `/api/pages?${populate.page}&filters[slug][$eq]=${encodeURIComponent(slug)}&status=published`,
  );
  return items[0] ?? null;
}

export async function getFormConfiguration(slug: string) {
  const items = await getCollection<FormConfiguration>(
    `/api/form-configurations?${populate.formConfiguration}&filters[slug][$eq]=${encodeURIComponent(slug)}&status=published`,
  );
  return items[0] ?? null;
}

export async function getSitemapContent() {
  const [pages, products, articles] = await Promise.all([
    getCollection<Pick<ContentPage, "slug">>(
      "/api/pages?fields[0]=slug&pagination[pageSize]=100&status=published",
    ),
    getCollection<Pick<Product, "slug">>(
      "/api/products?fields[0]=slug&pagination[pageSize]=100&status=published",
    ),
    getCollection<Pick<NewsArticle, "slug" | "publishedOn">>(
      "/api/news-articles?fields[0]=slug&fields[1]=publishedOn&pagination[pageSize]=100&status=published",
    ),
  ]);
  return { pages, products, articles };
}
