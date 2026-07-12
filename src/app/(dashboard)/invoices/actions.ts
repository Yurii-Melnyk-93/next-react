"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireOrgId } from "@/lib/auth";
import { calculateInvoiceTotal, createInvoiceSchema, dollarsToCents } from "@/types/invoice";
import { inngest } from "@/inngest/client";
import { invalidateInvoiceListCache } from "./queries";

export type FormState = { error: string } | null;

function parseItemsFromFormData(formData: FormData) {
  const descriptions = formData.getAll("itemDescription");
  const quantities = formData.getAll("itemQuantity");
  const unitPrices = formData.getAll("itemUnitPrice");

  return descriptions.map((description, index) => ({
    description,
    quantity: quantities[index],
    unitPrice: dollarsToCents(unitPrices[index]),
  }));
}

export async function createInvoiceAction(_prevState: FormState, formData: FormData): Promise<FormState> {
  const organizationId = await requireOrgId();

  const parsed = createInvoiceSchema.safeParse({
    clientId: formData.get("clientId"),
    currency: formData.get("currency") || "USD",
    dueDate: formData.get("dueDate"),
    items: parseItemsFromFormData(formData),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { clientId, currency, dueDate, items } = parsed.data;

  const client = await prisma.client.findFirst({ where: { id: clientId, organizationId } });
  if (!client) {
    return { error: "Client not found" };
  }

  const invoiceCount = await prisma.invoice.count({ where: { organizationId } });
  const number = `INV-${String(invoiceCount + 1).padStart(4, "0")}`;

  const invoice = await prisma.invoice.create({
    data: {
      number,
      currency,
      dueDate,
      status: "SENT",
      organizationId,
      clientId,
      items: { create: items },
    },
  });

  try {
    await inngest.send({
      name: "invoice/sent",
      data: { invoiceId: invoice.id, dueDate: dueDate.toISOString() },
    });
  } catch (error) {
    // Scheduling the overdue-check job is a side effect, not core to invoice creation —
    // don't fail the whole action if the Inngest Dev Server isn't running locally.
    console.error("Failed to send invoice/sent event to Inngest:", error);
  }

  await invalidateInvoiceListCache(organizationId);
  revalidatePath("/invoices");
  return null;
}

// Emulates hitting the payment provider's webhook, used by the "Simulate payment" button.
export async function simulatePaymentAction(invoiceId: string): Promise<void> {
  const organizationId = await requireOrgId();

  const invoice = await prisma.invoice.findFirst({
    where: { id: invoiceId, organizationId },
    include: { items: true },
  });
  if (!invoice) return;

  const amount = calculateInvoiceTotal(invoice.items);

  await prisma.$transaction([
    prisma.payment.create({
      data: { providerEventId: `sim_${invoice.id}_${Date.now()}`, invoiceId: invoice.id, amount },
    }),
    prisma.invoice.update({ where: { id: invoice.id }, data: { status: "PAID" } }),
  ]);

  await invalidateInvoiceListCache(organizationId);
  revalidatePath("/invoices");
}
