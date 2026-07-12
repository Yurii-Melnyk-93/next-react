import { describe, expect, it } from "vitest";
import { calculateInvoiceTotal, createInvoiceSchema, dollarsToCents } from "./invoice";

describe("calculateInvoiceTotal", () => {
  it("sums quantity * unitPrice across items", () => {
    const total = calculateInvoiceTotal([
      { quantity: 2, unitPrice: 5000 },
      { quantity: 1, unitPrice: 12000 },
    ]);
    expect(total).toBe(22000);
  });

  it("returns 0 for empty items", () => {
    expect(calculateInvoiceTotal([])).toBe(0);
  });
});

describe("dollarsToCents", () => {
  it("converts a dollar string to integer cents", () => {
    expect(dollarsToCents("12.5")).toBe(1250);
  });

  it("rounds to the nearest cent to avoid float artifacts", () => {
    expect(dollarsToCents("19.999")).toBe(2000);
  });

  it("returns NaN for missing input, which fails downstream int validation", () => {
    expect(Number.isNaN(dollarsToCents(undefined))).toBe(true);
  });
});

describe("createInvoiceSchema", () => {
  it("rejects an invoice with no items", () => {
    const result = createInvoiceSchema.safeParse({
      clientId: "ckv1q4z9x0000gzvj9c8k1a2b",
      dueDate: "2026-08-01",
      items: [],
    });
    expect(result.success).toBe(false);
  });
});
