import { getSql } from "@/lib/db";
import { parseDiscount, type Discount, type DiscountKind } from "@/lib/discount";

const KIND_KEY = "catalog_discount_kind";
const VALUE_KEY = "catalog_discount_value";

export async function readCatalogDiscount(): Promise<Discount> {
  const sql = await getSql();
  const rows = await sql<{ key: string; value: string }>`
    select key, value from shop_settings where key in (${KIND_KEY}, ${VALUE_KEY})
  `;
  const kind = rows.find((row) => row.key === KIND_KEY)?.value ?? "";
  const value = rows.find((row) => row.key === VALUE_KEY)?.value ?? "";
  return parseDiscount(kind, value);
}

export async function writeCatalogDiscount(kind: DiscountKind | null, value: number | null): Promise<void> {
  const sql = await getSql();
  await sql.query(
    `insert into shop_settings (key, value) values ($1, $2)
     on conflict (key) do update set value = excluded.value`,
    [KIND_KEY, kind ?? ""],
  );
  await sql.query(
    `insert into shop_settings (key, value) values ($1, $2)
     on conflict (key) do update set value = excluded.value`,
    [VALUE_KEY, value == null ? "" : String(value)],
  );
}
