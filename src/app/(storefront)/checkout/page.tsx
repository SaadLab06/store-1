import { getWilayas } from "@/lib/queries/wilayas";
import { CheckoutForm } from "@/components/checkout-form";

export const metadata = {
  title: "Checkout | visualtech.store",
};

export default async function CheckoutPage() {
  const wilayas = await getWilayas();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-foreground mb-8">Checkout</h1>
      <CheckoutForm wilayas={wilayas} />
    </div>
  );
}
