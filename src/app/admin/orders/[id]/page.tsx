import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { formatDZD } from "@/lib/utils";
import type { OrderStatus, Order, OrderItem, Wilaya, Product } from "@/types/database";
import type { BadgeVariant } from "@/components/ui/badge";

type OrderItemWithProduct = OrderItem & {
  product: Pick<Product, "id" | "name" | "slug" | "images"> | null;
};

type OrderWithDetails = Order & {
  wilaya: Wilaya | null;
  order_items: OrderItemWithProduct[];
};

function statusVariant(status: OrderStatus): BadgeVariant {
  switch (status) {
    case "pending":
      return "warning";
    case "confirmed":
      return "default";
    case "shipped":
      return "outline";
    case "delivered":
      return "success";
    default:
      return "outline";
  }
}

interface OrderDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailPage({
  params,
}: OrderDetailPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: orderRaw } = await supabase
    .from("orders")
    .select(
      `
      *,
      wilaya:wilayas(code, name_fr, name_ar, shipping_rate_dzd),
      order_items(
        id,
        order_id,
        product_id,
        quantity,
        unit_price_dzd,
        product:products(id, name, slug, images)
      )
    `
    )
    .eq("id", id)
    .single();

  if (!orderRaw) {
    notFound();
  }

  // Cast to our known type since Supabase typed client doesn't infer joins
  const order = orderRaw as unknown as OrderWithDetails;

  const subtotal = order.total_dzd - order.shipping_dzd;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/admin/orders"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          &larr; Back to Orders
        </Link>
      </div>

      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Order Details</h1>
          <p className="font-mono text-xs text-muted-foreground mt-1">{order.id}</p>
        </div>
        <Badge variant={statusVariant(order.status)} className="text-sm px-3 py-1">
          {order.status}
        </Badge>
      </div>

      {/* Customer Info */}
      <div className="bg-muted border border-border rounded-xl p-5 mb-5">
        <h2 className="text-sm font-semibold text-foreground mb-3">
          Customer Information
        </h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
          <div>
            <dt className="text-muted-foreground">Name</dt>
            <dd className="text-foreground">{order.customer_name}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Phone</dt>
            <dd className="text-foreground">{order.phone}</dd>
          </div>
          {order.email && (
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd className="text-foreground">{order.email}</dd>
            </div>
          )}
          <div>
            <dt className="text-muted-foreground">Wilaya</dt>
            <dd className="text-foreground">
              {order.wilaya
                ? `${order.wilaya.name_fr} (${order.wilaya_code})`
                : order.wilaya_code}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Commune</dt>
            <dd className="text-foreground">{order.commune}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-muted-foreground">Address</dt>
            <dd className="text-foreground">{order.address}</dd>
          </div>
        </dl>
      </div>

      {/* Order Items */}
      <div className="bg-muted border border-border rounded-xl overflow-hidden mb-5">
        <h2 className="text-sm font-semibold text-foreground px-5 py-3 border-b border-border">
          Order Items
        </h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-5 py-3 text-muted-foreground font-medium">
                Product
              </th>
              <th className="text-right px-5 py-3 text-muted-foreground font-medium">
                Qty
              </th>
              <th className="text-right px-5 py-3 text-muted-foreground font-medium">
                Unit Price
              </th>
              <th className="text-right px-5 py-3 text-muted-foreground font-medium">
                Subtotal
              </th>
            </tr>
          </thead>
          <tbody>
            {order.order_items?.map((item) => (
              <tr
                key={item.id}
                className="border-b border-border last:border-0"
              >
                <td className="px-5 py-3 text-foreground">
                  {item.product?.name ?? "Unknown product"}
                </td>
                <td className="px-5 py-3 text-right text-foreground">
                  {item.quantity}
                </td>
                <td className="px-5 py-3 text-right text-foreground">
                  {formatDZD(item.unit_price_dzd)}
                </td>
                <td className="px-5 py-3 text-right text-foreground">
                  {formatDZD(item.quantity * item.unit_price_dzd)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="border-t border-border px-5 py-3 space-y-1">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Subtotal</span>
            <span>{formatDZD(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Shipping</span>
            <span>{formatDZD(order.shipping_dzd)}</span>
          </div>
          <div className="flex justify-between text-sm font-semibold text-foreground pt-1 border-t border-border mt-1">
            <span>Total</span>
            <span>{formatDZD(order.total_dzd)}</span>
          </div>
        </div>
      </div>

      {/* Status Update */}
      <div className="bg-muted border border-border rounded-xl p-5">
        <h2 className="text-sm font-semibold text-foreground mb-3">
          Update Status
        </h2>
        <OrderStatusSelect
          orderId={order.id}
          currentStatus={order.status as OrderStatus}
        />
        <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
          {(["pending", "confirmed", "shipped", "delivered"] as const).map(
            (s, i, arr) => (
              <span key={s} className="flex items-center gap-1">
                <span
                  className={
                    order.status === s ? "text-accent font-medium" : ""
                  }
                >
                  {s}
                </span>
                {i < arr.length - 1 && <span>&rarr;</span>}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}
