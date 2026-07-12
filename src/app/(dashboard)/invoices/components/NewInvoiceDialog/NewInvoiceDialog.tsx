"use client";

import { useState } from "react";
import type { Client } from "@prisma/client";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Tooltip from "@mui/material/Tooltip";
import { InvoiceForm } from "../InvoiceForm";
import { disabledButtonWrapperStyles } from "./NewInvoiceDialog.styles";

export function NewInvoiceDialog({ clients }: { clients: Client[] }) {
  const [open, setOpen] = useState(false);
  const hasClients = clients.length > 0;

  return (
    <>
      <Tooltip title={hasClients ? "" : "Add a client first"}>
        <Box component="span" sx={disabledButtonWrapperStyles}>
          <Button variant="contained" onClick={() => setOpen(true)} disabled={!hasClients}>
            New invoice
          </Button>
        </Box>
      </Tooltip>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>New invoice</DialogTitle>
        <DialogContent>
          <InvoiceForm clients={clients} onSuccess={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
