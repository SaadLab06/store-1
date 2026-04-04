import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Badge, BadgeVariant } from "@/components/ui/badge";
import { formatDZD } from "@/lib/utils";
import type { OrderStatus } from "@/types/database";

function statusVariant(status: OrderStatus): BadgeVariant {
  switch (status) {
    case "delivered":
      return "success";
    case "shipped":
      return "default";
    case "confirmed":
      return "warning";
    case "pending":
    default:
      return "outline";
  }
}

function statusLabel(status: OrderStatus): string {
  switch (status) {
    case "pending":
      return "Pending";
    case "confirmed":
      return "Confirmed";
    case "shipped":
      return "Shipped";
    case "delivered":
      return "Delivered";
  }
}

export default async function OrdersPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/account/login?redirect=/account/orders");
  }

  const { data: orders, error } = await supabase
    .from("orders")
    .select("id, created_at, total_dzd, status, customer_name")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-muted-foreground">
          Failed to load orders. Please try again later.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">My Orders</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Your order history
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <div className="w-16 h-16 rounded-full bg-muted border border-border flex items-center justify-center mx-auto">
            <svg
              className="w-8 h-8 text-muted-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-foreground">
            No orders yet
          </h2>
          <p className="text-sm text-muted-foreground">
            You haven&apos;t placed any orders.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-accent hover:underline font-medium mt-2"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-muted border border-border rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-muted-foreground">
                    #{order.id.slice(0, 8).toUpperCase()}
                  </span>
                  <Badge variant={statusVariant(order.status)}>
                    {statusLabel(order.status)}
                  </Badge>
                </div>
                <p className="text-sm font-medium text-foreground">
                  {order.customer_name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(order.created_at).toLocaleDateString("fr-DZ", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div className="text-right">
                <p className="text-base font-semibold text-foreground">
                  {formatDZD(order.total_dzd)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
