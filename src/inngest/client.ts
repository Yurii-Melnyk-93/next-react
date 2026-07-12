import { Inngest, EventSchemas } from "inngest";

type Events = {
  "invoice/sent": { data: { invoiceId: string; dueDate: string } };
  "invoice/payment.received": { data: { invoiceId: string; amount: number } };
};

export const inngest = new Inngest({
  id: "docpay-invoicing",
  // Outside production, talk to the local Inngest Dev Server instead of Inngest Cloud
  // (which would otherwise reject the placeholder dev event key with a 401).
  isDev: process.env.NODE_ENV !== "production",
  schemas: new EventSchemas().fromRecord<Events>(),
});
