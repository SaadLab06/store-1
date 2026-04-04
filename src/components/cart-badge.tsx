"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart/cart-provider";

function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.61L23 6H6" />
    </svg>
  );
}

export function CartBadge() {
  const { getItemCount } = useCart();
  const cartCount = getItemCount();

  return (
    <Link
      href="/cart"
      aria-label={`Cart (${cartCount} items)`}
      className="relative flex items-center text-muted-foreground hover:text-foreground transition-colors"
    >
      <CartIcon />
      {cartCount > 0 && (
        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
          {cartCount}
        </span>
      )}
    </Link>
  );
}
