import assert from "node:assert/strict";
import test from "node:test";
import { applyDiscount, parseDiscount, requireDiscount, saleUnitPrice } from "./discount.ts";

test("no discount leaves the catalog price", () => {
  assert.equal(saleUnitPrice(11000, null, null, null, null), 11000);
  assert.equal(applyDiscount(11000, "percent", 0), 11000);
  assert.equal(applyDiscount(11000, null, 10), 11000);
});

test("percent and amount discounts round to whole tenge and stop at zero", () => {
  assert.equal(applyDiscount(11000, "percent", 10), 9900);
  assert.equal(applyDiscount(10555, "percent", 10), 9500);
  assert.equal(applyDiscount(11000, "amount", 500), 10500);
  assert.equal(applyDiscount(500, "amount", 800), 0);
  assert.equal(applyDiscount(11000, "percent", 100), 0);
});

test("product discount is applied before the range discount", () => {
  assert.equal(saleUnitPrice(11000, "amount", 1000, "percent", 10), 9000);
  assert.equal(saleUnitPrice(11000, null, null, "percent", 10), 9900);
  assert.equal(saleUnitPrice(11000, "percent", 10, null, null), 9900);
});

test("stored discounts ignore empty and invalid values", () => {
  assert.deepEqual(parseDiscount("", ""), { kind: null, value: null });
  assert.deepEqual(parseDiscount("percent", "10"), { kind: "percent", value: 10 });
  assert.deepEqual(parseDiscount("percent", "101"), { kind: null, value: null });
  assert.deepEqual(parseDiscount("amount", "0"), { kind: null, value: null });
  assert.deepEqual(requireDiscount("none", "10"), { kind: null, value: null });
  assert.throws(() => requireDiscount("percent", "0"), /размер скидки/);
});
