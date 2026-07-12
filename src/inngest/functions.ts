import { inngest } from "./client";
import { prisma } from "@/lib/prisma";

// N days after the invoice is sent, check whether it was paid; if not, mark it OVERDUE.
export const markOverdueInvoice = inngest.createFunction(
  { id: "mark-overdue-invoice" },
  { event: "invoice/sent" },
  async ({ event, step }) => {
    const { invoiceId, dueDate } = event.data;

    await step.sleepUntil("wait-until-due-date", dueDate);

    await step.run("check-and-mark-overdue", async () => {
      const invoice = await prisma.invoice.findUnique({ where: { id: invoiceId } });
      if (invoice && invoice.status === "SENT") {
        await prisma.invoice.update({
          where: { id: invoiceId },
          data: { status: "OVERDUE" },
        });
      }
    });
  }
);

export const functions = [markOverdueInvoice];
