"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart/cart-provider";

interface AddToCartButtonProps {
  productId: string;
  name: string;
  slug: string;
  price_dzd: number;
  image: string | null;
  disabled?: boolean;
}

export function AddToCartButton({
  productId,
  name,
  slug,
  price_dzd,
  image,
  disabled,
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    if (disabled) return;
    addItem({ productId, name, slug, price_dzd, image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <Button
      size="lg"
      className="w-full sm:w-auto"
      disabled={disabled}
      onClick={handleClick}
    >
      {disabled ? "Out of Stock" : added ? "Added!" : "Add to Cart"}
    </Button>
  );
}
