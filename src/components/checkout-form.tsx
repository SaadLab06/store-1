"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart/cart-provider";
import { createOrder } from "@/lib/actions/orders";
import { OrderSummary } from "@/components/order-summary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { formatDZD } from "@/lib/utils";
import type { Wilaya } from "@/types/database";

interface CheckoutFormProps {
  wilayas: Wilaya[];
}

export function CheckoutForm({ wilayas }: CheckoutFormProps) {
  const router = useRouter();
  const { state, clearCart } = useCart();
  const items = state.items;

  const [formData, setFormData] = useState({
    customer_name: "",
    phone: "",
    email: "",
    wilaya_code: "",
    commune: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedWilaya = wilayas.find((w) => w.code === formData.wilaya_code) ?? null;
  const shippingRate = selectedWilaya?.shipping_rate_dzd ?? null;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
        <p className="text-muted-foreground">Your cart is empty.</p>
        <Link href="/" className="text-accent hover:underline text-sm">
          Browse Products
        </Link>
      </div>
    );
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await createOrder({
      customer_name: formData.customer_name,
      phone: formData.phone,
      email: formData.email || null,
      wilaya_code: formData.wilaya_code,
      commune: formData.commune,
      address: formData.address,
      items: items.map((item) => ({
        product_id: item.productId,
        quantity: item.quantity,
        unit_price_dzd: item.price_dzd,
      })),
    });

    if (!result.success) {
      setError(result.error ?? "Something went wrong. Please try again.");
      setLoading(false);
      return;
    }

    clearCart();
    router.push(`/checkout/confirmation?orderId=${result.data!.orderId}`);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <h2 className="text-lg font-semibold text-foreground">Delivery Details</h2>

        {/* Full name */}
        <div className="space-y-1">
          <label htmlFor="customer_name" className="text-sm font-medium text-foreground">
            Full Name <span className="text-danger">*</span>
          </label>
          <Input
            id="customer_name"
            name="customer_name"
            placeholder="Your full name"
            value={formData.customer_name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Phone */}
        <div className="space-y-1">
          <label htmlFor="phone" className="text-sm font-medium text-foreground">
            Phone Number <span className="text-danger">*</span>
          </label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="0550 000 000"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email{" "}
            <span className="text-muted-foreground text-xs">(optional)</span>
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        {/* Wilaya */}
        <div className="space-y-1">
          <label htmlFor="wilaya_code" className="text-sm font-medium text-foreground">
            Wilaya <span className="text-danger">*</span>
          </label>
          <div className="flex items-center gap-3">
            <Select
              id="wilaya_code"
              name="wilaya_code"
              value={formData.wilaya_code}
              onChange={handleChange}
              required
              className="flex-1"
            >
              <option value="">Select your wilaya</option>
              {wilayas.map((w) => (
                <option key={w.code} value={w.code}>
                  {w.code} - {w.name_fr}
                </option>
              ))}
            </Select>
            {selectedWilaya && (
              <span className="text-sm text-accent font-medium shrink-0">
                +{formatDZD(selectedWilaya.shipping_rate_dzd)}
              </span>
            )}
          </div>
        </div>

        {/* Commune */}
        <div className="space-y-1">
          <label htmlFor="commune" className="text-sm font-medium text-foreground">
            Commune / City <span className="text-danger">*</span>
          </label>
          <Input
            id="commune"
            name="commune"
            placeholder="Your commune or city"
            value={formData.commune}
            onChange={handleChange}
            required
          />
        </div>

        {/* Address */}
        <div className="space-y-1">
          <label htmlFor="address" className="text-sm font-medium text-foreground">
            Delivery Address <span className="text-danger">*</span>
          </label>
          <Input
            id="address"
            name="address"
            placeholder="Street, building, apartment..."
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        {/* Error */}
        {error && (
          <p className="text-sm text-danger bg-danger/10 border border-danger/30 rounded-md px-3 py-2">
            {error}
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={loading}
        >
          {loading ? "Placing Order..." : "Place Order"}
        </Button>
      </form>

      {/* Order summary */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Order Summary</h2>
        <OrderSummary items={items} shippingRate={shippingRate} />
      </div>
    </div>
  );
}
