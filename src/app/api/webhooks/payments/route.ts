import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { invalidateInvoiceListCache } from "@/app/(dashboard)/invoices/queries";

const paymentWebhookSchema = z.object({
  providerEventId: z.string().min(1),
  invoiceId: z.string().cuid(),
  amount: z.number().int().positive(),
});

// Emulates an inbound webhook from a payment provider.
// Idempotency: providerEventId is unique in the DB, so a redelivery won't create a duplicate payment.
export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = paymentWebhookSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { providerEventId, invoiceId, amount } = parsed.data;

  const invoice = await prisma.invoice.findUnique({ where: { id: invoiceId } });
  if (!invoice) {
    return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
  }

  const existing = await prisma.payment.findUnique({ where: { providerEventId } });
  if (existing) {
    return NextResponse.json({ status: "already_processed" }, { status: 200 });
  }

  await prisma.$transaction([
    prisma.payment.create({ data: { providerEventId, invoiceId, amount } }),
    prisma.invoice.update({ where: { id: invoiceId }, data: { status: "PAID" } }),
  ]);

  await invalidateInvoiceListCache(invoice.organizationId);

  return NextResponse.json({ status: "ok" }, { status: 200 });
}
