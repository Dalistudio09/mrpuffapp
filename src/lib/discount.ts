export type DiscountKind = "amount" | "percent";

export type Discount = {
  kind: DiscountKind | null;
  value: number | null;
};

const NONE: Discount = { kind: null, value: null };

export function parseDiscount(kind: unknown, value: unknown): Discount {
  if (kind !== "amount" && kind !== "percent") return NONE;
  const raw = typeof value === "number" ? value : Number(String(value ?? "").trim());
  if (!Number.isInteger(raw) || raw < 1 || raw > 1_000_000) return NONE;
  if (kind === "percent" && raw > 100) return NONE;
  return { kind, value: raw };
}

export function requireDiscount(kind: unknown, value: unknown): Discount {
  const empty = kind == null || kind === "" || kind === "none";
  if (empty) return NONE;
  const parsed = parseDiscount(kind, value);
  if (!parsed.kind) throw new Error("Укажите размер скидки");
  return parsed;
}

export function applyDiscount(price: number, kind: DiscountKind | null, value: number | null): number {
  if (!kind || value == null || value <= 0) return price;
  if (kind === "percent") {
    const percent = Math.min(100, value);
    return Math.max(0, Math.round((price * (100 - percent)) / 100));
  }
  return Math.max(0, price - value);
}

/** Product discount first, then the range discount on that result. */
export function saleUnitPrice(
  price: number,
  productKind: DiscountKind | null,
  productValue: number | null,
  catalogKind: DiscountKind | null,
  catalogValue: number | null,
): number {
  return applyDiscount(applyDiscount(price, productKind, productValue), catalogKind, catalogValue);
}
