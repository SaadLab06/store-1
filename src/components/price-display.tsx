import { cn } from "@/lib/utils";
import { formatDZD } from "@/lib/utils";

interface PriceDisplayProps {
  amount: number;
  size?: "sm" | "default" | "lg";
  className?: string;
}

const sizeClasses: Record<NonNullable<PriceDisplayProps["size"]>, string> = {
  sm: "text-sm",
  default: "text-base",
  lg: "text-2xl",
};

export function PriceDisplay({ amount, size = "default", className }: PriceDisplayProps) {
  return (
    <span
      className={cn(
        "font-bold text-accent",
        sizeClasses[size],
        className
      )}
    >
      {formatDZD(amount)}
    </span>
  );
}
