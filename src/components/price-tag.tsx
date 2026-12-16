import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";

export function PriceTag({
  price,
  salePrice,
  className,
}: {
  price: number;
  salePrice?: number;
  className?: string;
}) {
  const sale = salePrice ?? price;
  if (sale >= price) {
    return <span className={cn("tabular-nums", className)}>{formatPrice(price)}</span>;
  }
  return (
    <span className={cn("tabular-nums", className)}>
      <span className="line-through opacity-60">{formatPrice(price)}</span>{" "}
      <span>{formatPrice(sale)}</span>
    </span>
  );
}
