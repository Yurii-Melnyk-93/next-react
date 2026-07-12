import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import type { InvoiceStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireOrgId } from "@/lib/auth";
import { calculateInvoiceTotal } from "@/types/invoice";
import { NewInvoiceDialog } from "./components/NewInvoiceDialog";
import { simulatePaymentAction } from "./actions";
import { getInvoiceListItems } from "./queries";

const STATUS_COLOR: Record<InvoiceStatus, "default" | "info" | "success" | "warning" | "error"> = {
  DRAFT: "default",
  SENT: "info",
  PAID: "success",
  OVERDUE: "warning",
  CANCELLED: "error",
};

export default async function InvoicesPage() {
  const organizationId = await requireOrgId();
  const [invoices, clients] = await Promise.all([
    getInvoiceListItems(organizationId),
    prisma.client.findMany({ where: { organizationId }, orderBy: { name: "asc" } }),
  ]);

  return (
    <Stack spacing={3}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h4" fontWeight={700}>
          Invoices
        </Typography>
        <NewInvoiceDialog clients={clients} />
      </Stack>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Number</TableCell>
              <TableCell>Client</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Due date</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {invoices.map((invoice) => {
              const total = calculateInvoiceTotal(invoice.items);
              const simulatePayment = simulatePaymentAction.bind(null, invoice.id);
              return (
                <TableRow key={invoice.id} hover>
                  <TableCell>{invoice.number}</TableCell>
                  <TableCell>{invoice.clientName}</TableCell>
                  <TableCell>
                    <Chip label={invoice.status} color={STATUS_COLOR[invoice.status]} size="small" />
                  </TableCell>
                  <TableCell>
                    {(total / 100).toFixed(2)} {invoice.currency}
                  </TableCell>
                  <TableCell>{new Date(invoice.dueDate).toLocaleDateString()}</TableCell>
                  <TableCell align="right">
                    {invoice.status !== "PAID" && (
                      <form action={simulatePayment}>
                        <Button type="submit" size="small" variant="outlined">
                          Simulate payment
                        </Button>
                      </form>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
            {invoices.length === 0 && (
              <TableRow>
                <TableCell colSpan={6}>
                  <Typography color="text.secondary">No invoices yet.</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}
