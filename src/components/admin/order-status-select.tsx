"use client";

import { useState, useTransition } from "react";
import { Select } from "@/components/ui/select";
import { updateOrderStatus } from "@/lib/actions/products";
import type { OrderStatus } from "@/types/database";

const STATUS_ORDER: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
];

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
};

interface OrderStatusSelectProps {
  orderId: string;
  currentStatus: OrderStatus;
}

export function OrderStatusSelect({
  orderId,
  currentStatus,
}: OrderStatusSelectProps) {
  const [status, setStatus] = useState<OrderStatus>(currentStatus);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const currentIndex = STATUS_ORDER.indexOf(currentStatus);

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value as OrderStatus;
    setError(null);
    startTransition(async () => {
      const result = await updateOrderStatus(orderId, newStatus);
      if (!result.success) {
        setError(result.error ?? "Failed to update");
        return;
      }
      setStatus(newStatus);
    });
  }

  return (
    <div className="space-y-1">
      <Select
        value={status}
        onChange={handleChange}
        disabled={isPending}
        className="w-40"
      >
        {STATUS_ORDER.map((s, i) => (
          <option key={s} value={s} disabled={i < currentIndex}>
            {STATUS_LABELS[s]}
          </option>
        ))}
      </Select>
      {isPending && (
        <p className="text-xs text-muted-foreground">Updating…</p>
      )}
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}
