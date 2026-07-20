import type { Metadata } from "next";
import { getContentPage, getProducts } from "@/lib/strapi";
import { pageMetadata } from "@/lib/metadata";
import { PageIntro } from "@/components/content/page-intro";
import { ProductCard } from "@/components/content/product-card";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getContentPage("products");
  return page ? pageMetadata(page.seo, page.title, page.summary) : {};
}
export default async function ProductsPage() {
  const [page, products] = await Promise.all([
    getContentPage("products"),
    getProducts(),
  ]);
  if (!page) return null;
  return (
    <>
      <PageIntro
        title={page.title}
        summary={page.summary}
        image={page.heroImage}
      />
      <section className="shell py-16 lg:py-20">
        <div className="grid gap-5 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.documentId} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
