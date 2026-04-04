import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { formatDZD } from "@/lib/utils";
import type { OrderStatus } from "@/types/database";
import type { BadgeVariant } from "@/components/ui/badge";

type OrderRow = {
  id: string;
  customer_name: string;
  phone: string;
  email: string | null;
  wilaya_code: string;
  commune: string;
  address: string;
  status: OrderStatus;
  total_dzd: number;
  shipping_dzd: number;
  created_at: string;
  user_id: string | null;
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

export default async function AdminOrdersPage() {
  const supabase = await createClient();

  const { data: ordersRaw } = await supabase
    .from("orders")
    .select("id, customer_name, phone, email, wilaya_code, commune, address, status, total_dzd, shipping_dzd, created_at, user_id")
    .order("created_at", { ascending: false });

  const orders = (ordersRaw ?? []) as OrderRow[];

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">Orders</h1>

      <div className="bg-muted border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Order ID
              </th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Customer
              </th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Phone
              </th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Wilaya
              </th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Total
              </th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Status
              </th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-muted-foreground"
                >
                  No orders yet.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-border last:border-0 hover:bg-background/50 transition-colors"
                >
                  <td className="px-4 py-3 font-mono text-xs text-foreground">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="text-accent hover:underline"
                    >
                      {order.id.slice(0, 8)}&hellip;
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-foreground">
                    {order.customer_name}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {order.phone}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {order.wilaya_code}
                  </td>
                  <td className="px-4 py-3 text-foreground">
                    {formatDZD(order.total_dzd)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant(order.status)}>
                      {order.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    {new Date(order.created_at).toLocaleDateString("fr-DZ")}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
