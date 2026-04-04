import Link from "next/link";
import { Button } from "@/components/ui/button";

interface PageProps {
  searchParams: Promise<{ orderId?: string }>;
}

export const metadata = {
  title: "Order Confirmed | visualtech.store",
};

export default async function ConfirmationPage({ searchParams }: PageProps) {
  const { orderId } = await searchParams;

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex flex-col items-center text-center gap-6">
        {/* Success icon */}
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 border border-accent/30">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8 text-accent"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">
            Thank you for your order!
          </h1>
          <p className="text-muted-foreground">
            Your order has been placed successfully.
          </p>
        </div>

        {orderId && (
          <div className="rounded-lg border border-border bg-muted px-6 py-4 w-full">
            <p className="text-sm text-muted-foreground">Order ID</p>
            <p className="font-mono text-sm text-foreground mt-1 break-all">{orderId}</p>
          </div>
        )}

        <div className="rounded-lg border border-border bg-muted/50 px-6 py-4 w-full text-left space-y-2">
          <p className="text-sm font-medium text-foreground">What happens next?</p>
          <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
            <li>You&apos;ll receive a call to confirm your order</li>
            <li>We&apos;ll arrange delivery to your address</li>
            <li>Payment is collected on delivery</li>
          </ul>
        </div>

        {/* WhatsApp link */}
        <a
          href={`https://wa.me/213XXXXXXXXX?text=${encodeURIComponent(
            `Hi, I just placed order ${orderId ?? ""} on visualtech.store`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-md border border-border bg-muted px-4 py-2 text-sm text-foreground hover:bg-muted/80 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5 text-green-500"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Chat with us on WhatsApp about your order
        </a>

        <Link href="/">
          <Button variant="outline" size="lg">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  );
}
