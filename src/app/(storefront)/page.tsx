// This serves as the root "/" page. Do NOT create src/app/page.tsx or it will shadow this route.
import Link from "next/link";
import type { Metadata } from "next";
import { TrustBar } from "@/components/trust-bar";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { getCategories } from "@/lib/queries/categories";
import { getFeaturedProducts } from "@/lib/queries/products";
import type { Product, Category } from "@/types/database";

export const metadata: Metadata = {
  title: "VisualTech Store — Studio & Photography Equipment",
  description:
    "Premium studio and photography equipment for Algerian creators. Lighting, modifiers, grip, audio, and curated bundles. Cash on Delivery across 58 wilayas.",
  openGraph: {
    title: "VisualTech Store — Studio & Photography Equipment",
    description:
      "Premium studio and photography equipment for Algerian creators. Cash on Delivery across 58 wilayas. No advance payment required.",
    url: "https://visualtech.store",
    siteName: "VisualTech Store",
    locale: "en_US",
    type: "website",
  },
};

export default async function HomePage() {
  const [categories, featuredProducts] = await Promise.all([
    getCategories(),
    getFeaturedProducts(),
  ]);

  const firstCategory = categories[0];

  // Group featured products by category
  const productsByCategory = categories.reduce<Record<string, Product[]>>(
    (acc, cat) => {
      acc[cat.id] = featuredProducts.filter((p) => p.category_id === cat.id);
      return acc;
    },
    {}
  );

  const hasAnyProducts = featuredProducts.length > 0;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-background py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-background to-background pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
            visualtech.store
          </p>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Studio Equipment for{" "}
            <span className="text-accent">Algerian Creators</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Premium cameras, lighting, and audio gear — delivered to all 58
            wilayas with cash on delivery. No advance payment required.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            {firstCategory ? (
              <Link
                href={`/category/${firstCategory.slug}`}
                className="inline-flex items-center justify-center gap-2 font-medium transition-colors h-12 px-6 text-base rounded-lg bg-accent text-white hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Browse Equipment
              </Link>
            ) : (
              <Button size="lg" disabled>
                Browse Equipment
              </Button>
            )}
            <Link
              href="#featured"
              className="inline-flex items-center justify-center gap-2 font-medium transition-colors h-12 px-6 text-base rounded-lg border border-border text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              View Featured
            </Link>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <TrustBar />

      {/* Featured products */}
      <section id="featured" className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!hasAnyProducts ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-10 w-10 text-muted-foreground"
                  aria-hidden="true"
                >
                  <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-foreground">Coming Soon</h2>
              <p className="mt-2 text-muted-foreground">
                Our product catalog is being prepared. Check back soon.
              </p>
            </div>
          ) : (
            categories
              .filter((cat) => (productsByCategory[cat.id] ?? []).length > 0)
              .map((cat: Category) => {
                const products = productsByCategory[cat.id] ?? [];
                return (
                  <div key={cat.id} className="mb-16 last:mb-0">
                    <div className="mb-6 flex items-center justify-between">
                      <h2 className="text-2xl font-bold text-foreground">
                        {cat.name}
                      </h2>
                      <Link
                        href={`/category/${cat.slug}`}
                        className="text-sm font-medium text-accent hover:underline"
                      >
                        View All &rarr;
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  </div>
                );
              })
          )}
        </div>
      </section>
    </>
  );
}
