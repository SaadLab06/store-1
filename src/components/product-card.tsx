import Link from "next/link";
import Image from "next/image";
import { formatDZD } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface Product {
  name: string;
  slug: string;
  price_dzd: number;
  images: string[];
  stock_quantity: number;
}

interface ProductCardProps {
  product: Product;
}

function CameraPlaceholder() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-muted">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-12 w-12 text-border"
        aria-hidden="true"
      >
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    </div>
  );
}

export function ProductCard({ product }: ProductCardProps) {
  const { name, slug, price_dzd, images, stock_quantity } = product;
  const isOutOfStock = stock_quantity === 0;
  const primaryImage = images[0] ?? null;

  return (
    <Link
      href={`/product/${slug}`}
      className="group flex flex-col rounded-xl border border-border bg-muted overflow-hidden transition-all duration-200 hover:border-accent hover:shadow-[0_0_0_1px_theme(colors.accent)] hover:scale-[1.02]"
    >
      {/* Image container — 4:3 aspect ratio */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <CameraPlaceholder />
        )}
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/60">
            <Badge variant="danger" className="text-sm px-3 py-1">
              Out of Stock
            </Badge>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-2 p-4">
        <h3 className="text-sm font-medium text-foreground line-clamp-2 leading-snug">
          {name}
        </h3>
        <p className="text-base font-bold text-accent">
          {formatDZD(price_dzd)}
        </p>
      </div>
    </Link>
  );
}
