import "server-only";
import type { InvoiceStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { invoicesCacheKey, redis } from "@/lib/redis";

const CACHE_TTL_SECONDS = 30;

export type InvoiceListItem = {
  id: string;
  number: string;
  status: InvoiceStatus;
  currency: string;
  dueDate: string; // ISO string — keeps the shape JSON-cache-friendly
  clientName: string;
  items: { quantity: number; unitPrice: number }[];
};

// Read-through cache: serve the invoice list from Redis when warm, otherwise
// query Postgres and populate the cache for the next request.
export async function getInvoiceListItems(organizationId: string): Promise<InvoiceListItem[]> {
  const cacheKey = invoicesCacheKey(organizationId);

  try {
    const cached = await redis.get(cacheKey);
    if (cached) return JSON.parse(cached) as InvoiceListItem[];
  } catch {
    // Redis unavailable — fall through to Postgres.
  }

  const invoices = await prisma.invoice.findMany({
    where: { organizationId },
    include: { client: true, items: true },
    orderBy: { createdAt: "desc" },
  });

  const items: InvoiceListItem[] = invoices.map((invoice) => ({
    id: invoice.id,
    number: invoice.number,
    status: invoice.status,
    currency: invoice.currency,
    dueDate: invoice.dueDate.toISOString(),
    clientName: invoice.client.name,
    items: invoice.items.map((item) => ({ quantity: item.quantity, unitPrice: item.unitPrice })),
  }));

  try {
    await redis.set(cacheKey, JSON.stringify(items), "EX", CACHE_TTL_SECONDS);
  } catch {
    // Best-effort write — a failed cache write just means the next read hits Postgres again.
  }

  return items;
}

export async function invalidateInvoiceListCache(organizationId: string): Promise<void> {
  try {
    await redis.del(invoicesCacheKey(organizationId));
  } catch {
    // Nothing to invalidate if Redis is down; the short TTL bounds staleness anyway.
  }
}
