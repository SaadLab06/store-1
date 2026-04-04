import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [
    { count: totalOrders },
    { count: pendingOrders },
    { count: totalProducts },
    { count: lowStockProducts },
  ] = await Promise.all([
    supabase
      .from("orders")
      .select("*", { count: "exact", head: true }),
    supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("products")
      .select("*", { count: "exact", head: true }),
    supabase
      .from("products")
      .select("*", { count: "exact", head: true })
      .lt("stock_quantity", 5),
  ]);

  const stats = [
    {
      label: "Total Orders",
      value: totalOrders ?? 0,
      href: "/admin/orders",
    },
    {
      label: "Pending Orders",
      value: pendingOrders ?? 0,
      href: "/admin/orders",
    },
    {
      label: "Total Products",
      value: totalProducts ?? 0,
      href: "/admin/products",
    },
    {
      label: "Low Stock Products",
      value: lowStockProducts ?? 0,
      href: "/admin/products",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-muted border border-border rounded-xl p-6"
          >
            <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
            <p className="text-4xl font-bold text-foreground">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <Link
          href="/admin/products"
          className="bg-accent text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-accent-hover transition-colors"
        >
          Manage Products
        </Link>
        <Link
          href="/admin/orders"
          className="border border-border text-foreground rounded-md px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
        >
          Manage Orders
        </Link>
      </div>
    </div>
  );
}
