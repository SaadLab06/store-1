import { formatDZD } from "@/lib/utils";
import type { CartItem } from "@/lib/cart/types";

interface OrderSummaryProps {
  items: CartItem[];
  shippingRate: number | null;
}

export function OrderSummary({ items, shippingRate }: OrderSummaryProps) {
  const subtotal = items.reduce((sum, i) => sum + i.price_dzd * i.quantity, 0);
  const total = subtotal + (shippingRate ?? 0);

  return (
    <div className="rounded-lg border border-border bg-muted p-4 space-y-4">
      <h3 className="font-semibold text-foreground text-sm uppercase tracking-wide">
        Order Summary
      </h3>

      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.productId} className="flex justify-between text-sm">
            <span className="text-muted-foreground truncate max-w-[60%]">
              {item.name}{" "}
              <span className="text-muted-foreground/70">x{item.quantity}</span>
            </span>
            <span className="text-foreground font-medium shrink-0">
              {formatDZD(item.price_dzd * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-3 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="text-foreground">{formatDZD(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span className="text-foreground">
            {shippingRate !== null ? formatDZD(shippingRate) : "Select wilaya"}
          </span>
        </div>
        <div className="flex justify-between text-base font-semibold border-t border-border pt-2">
          <span className="text-foreground">Total</span>
          <span className="text-accent">
            {shippingRate !== null ? formatDZD(total) : "—"}
          </span>
        </div>
      </div>
    </div>
  );
}
