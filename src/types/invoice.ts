import { z } from "zod";

// Single schema shared by the client form and the Server Action — one source of truth for validation.
export const invoiceItemSchema = z.object({
  description: z.string().min(1, "Опис обовʼязковий").max(200),
  quantity: z.coerce.number().int().positive(),
  unitPrice: z.coerce.number().int().nonnegative(), // in cents
});

export const createInvoiceSchema = z.object({
  clientId: z.string().cuid(),
  currency: z.string().length(3).default("USD"),
  dueDate: z.coerce.date(),
  items: z.array(invoiceItemSchema).min(1, "Потрібна хоча б одна позиція"),
});

export type CreateInvoiceInput = z.infer<typeof createInvoiceSchema>;
export type InvoiceItemInput = z.infer<typeof invoiceItemSchema>;

export function calculateInvoiceTotal(items: Pick<InvoiceItemInput, "quantity" | "unitPrice">[]): number {
  return items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
}

export const SUPPORTED_CURRENCIES = ["USD", "EUR", "GBP", "UAH", "PLN"] as const;
export type SupportedCurrency = (typeof SUPPORTED_CURRENCIES)[number];

export const CURRENCY_SYMBOLS: Record<SupportedCurrency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  UAH: "₴",
  PLN: "zł",
};

// The form collects dollars (e.g. "12.50"); storage and math use integer cents
// to avoid floating-point rounding errors.
export function dollarsToCents(value: FormDataEntryValue | undefined): number {
  return Math.round(Number(value) * 100);
}
