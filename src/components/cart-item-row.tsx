"use client";

import Image from "next/image";
import Link from "next/link";
import { formatDZD } from "@/lib/utils";
import { useCart } from "@/lib/cart/cart-provider";
import type { CartItem } from "@/lib/cart/types";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 py-4 border-b border-border last:border-0">
      {/* Image */}
      <div className="relative h-20 w-20 shrink-0 rounded-md overflow-hidden bg-muted border border-border">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-8 w-8 opacity-40"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 min-w-0">
        <Link
          href={`/product/${item.slug}`}
          className="text-sm font-medium text-foreground hover:text-accent transition-colors truncate"
        >
          {item.name}
        </Link>
        <span className="text-sm text-muted-foreground">
          {formatDZD(item.price_dzd)} each
        </span>

        {/* Quantity controls */}
        <div className="flex items-center gap-2 mt-1">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
            className="flex h-7 w-7 items-center justify-center rounded border border-border text-foreground hover:bg-muted transition-colors text-sm"
          >
            −
          </button>
          <span className="min-w-[1.5rem] text-center text-sm font-medium text-foreground">
            {item.quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
            className="flex h-7 w-7 items-center justify-center rounded border border-border text-foreground hover:bg-muted transition-colors text-sm"
          >
            +
          </button>
        </div>
      </div>

      {/* Line total + remove */}
      <div className="flex flex-col items-end justify-between shrink-0">
        <span className="text-sm font-semibold text-foreground">
          {formatDZD(item.price_dzd * item.quantity)}
        </span>
        <button
          type="button"
          aria-label="Remove item"
          onClick={() => removeItem(item.productId)}
          className="text-xs text-muted-foreground hover:text-danger transition-colors"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
