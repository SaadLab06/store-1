import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { TrustBar } from "@/components/trust-bar";
import { ImageGallery } from "@/components/image-gallery";
import { SpecsTable } from "@/components/specs-table";
import { PriceDisplay } from "@/components/price-display";
import { Badge } from "@/components/ui/badge";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { getProductBySlug } from "@/lib/queries/products";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  const description = product.description
    ? product.description.slice(0, 160)
    : `Buy ${product.name} — premium studio equipment delivered across Algeria.`;

  const ogImage = product.images?.[0]
    ? { url: product.images[0], alt: product.name }
    : undefined;

  return {
    title: `${product.name} | visualtech.store`,
    description,
    openGraph: {
      title: product.name,
      description,
      url: `https://visualtech.store/product/${product.slug}`,
      siteName: "VisualTech Store",
      type: "website",
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const isOutOfStock = product.stock_quantity === 0;
  const hasSpecs = product.specs && Object.keys(product.specs).length > 0;

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Left: Image gallery */}
          <div>
            <ImageGallery images={product.images ?? []} alt={product.name} />
          </div>

          {/* Right: Product info */}
          <div className="flex flex-col gap-6">
            {/* Breadcrumb */}
            {product.category && (
              <nav className="flex items-center gap-1 text-sm text-muted-foreground">
                <Link href="/" className="hover:text-foreground transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link
                  href={`/category/${product.category.slug}`}
                  className="hover:text-foreground transition-colors"
                >
                  {product.category.name}
                </Link>
                <span>/</span>
                <span className="text-foreground truncate max-w-[200px]">
                  {product.name}
                </span>
              </nav>
            )}

            {/* Name */}
            <h1 className="text-3xl font-bold text-foreground leading-tight">
              {product.name}
            </h1>

            {/* Price */}
            <PriceDisplay amount={product.price_dzd} size="lg" />

            {/* Stock status */}
            <div>
              {isOutOfStock ? (
                <Badge variant="danger">Out of Stock</Badge>
              ) : (
                <Badge variant="success">In Stock</Badge>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            )}

            {/* Specs */}
            {hasSpecs && (
              <div>
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Specifications
                </h2>
                <SpecsTable specs={product.specs} />
              </div>
            )}

            {/* Add to cart */}
            <div className="pt-2">
              <AddToCartButton
                productId={product.id}
                name={product.name}
                slug={product.slug}
                price_dzd={product.price_dzd}
                image={product.images[0] ?? null}
                disabled={isOutOfStock}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Trust bar */}
      <TrustBar />
    </>
  );
}
