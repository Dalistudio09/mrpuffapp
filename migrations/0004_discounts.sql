-- Per-product and catalog discounts. The catalog price stays in products.price.
-- A null discount_kind means the product has no discount of its own.

alter table products add column if not exists discount_kind text;
alter table products add column if not exists discount_value integer;

alter table products drop constraint if exists products_discount_kind_chk;
alter table products add constraint products_discount_kind_chk
  check (discount_kind is null or discount_kind in ('amount', 'percent'));

alter table products drop constraint if exists products_discount_value_chk;
alter table products add constraint products_discount_value_chk
  check (discount_value is null or (discount_value >= 1 and discount_value <= 1000000));
