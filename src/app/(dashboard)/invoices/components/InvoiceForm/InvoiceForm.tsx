"use client";

import { useFormState } from "react-dom";
import { useState } from "react";
import type { Client } from "@prisma/client";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { SubmitButton } from "@/components/SubmitButton";
import { FormSuccessWatcher } from "@/components/FormSuccessWatcher";
import { CURRENCY_SYMBOLS, SUPPORTED_CURRENCIES, type SupportedCurrency } from "@/types/invoice";
import { createInvoiceAction, type FormState } from "../../actions";
import {
  addLineItemButtonStyles,
  invoiceFormStyles,
  itemRowStyles,
  lineItemsHeadingStyles,
  priceFieldStyles,
  quantityFieldStyles,
} from "./InvoiceForm.styles";

const initialState: FormState = null;

type ItemRow = { id: number };

export function InvoiceForm({ clients, onSuccess }: { clients: Client[]; onSuccess: () => void }) {
  const [state, formAction] = useFormState(createInvoiceAction, initialState);
  const [rows, setRows] = useState<ItemRow[]>([{ id: 0 }]);
  const [currency, setCurrency] = useState<SupportedCurrency>("USD");

  return (
    <form action={formAction}>
      <FormSuccessWatcher hasError={!!state?.error} onSuccess={onSuccess} />
      <Stack spacing={3} sx={invoiceFormStyles}>
        <TextField name="clientId" label="Client" select required defaultValue="">
          {clients.map((client) => (
            <MenuItem key={client.id} value={client.id}>
              {client.name}
            </MenuItem>
          ))}
        </TextField>

        <Stack direction="row" spacing={2}>
          <TextField
            name="dueDate"
            label="Due date"
            type="date"
            required
            InputLabelProps={{ shrink: true }}
            fullWidth
          />
          <TextField
            name="currency"
            label="Currency"
            select
            value={currency}
            onChange={(event) => setCurrency(event.target.value as SupportedCurrency)}
            sx={{ width: 120 }}
          >
            {SUPPORTED_CURRENCIES.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
        </Stack>

        <Divider />
        <Typography variant="subtitle1" sx={lineItemsHeadingStyles}>
          Line items
        </Typography>

        {rows.map((row) => (
          <Stack key={row.id} spacing={1.5} sx={itemRowStyles}>
            <Stack direction="row" spacing={2}>
              <TextField
                name="itemQuantity"
                label="Qty"
                type="number"
                defaultValue={1}
                inputProps={{ min: 1 }}
                required
                size="small"
                sx={quantityFieldStyles}
              />
              <TextField
                name="itemUnitPrice"
                label="Price"
                type="number"
                inputProps={{ min: 0, step: 0.01 }}
                InputProps={{
                  startAdornment: <InputAdornment position="start">{CURRENCY_SYMBOLS[currency]}</InputAdornment>,
                }}
                required
                size="small"
                InputLabelProps={{ shrink: true }}
                sx={priceFieldStyles}
              />
            </Stack>
            <TextField name="itemDescription" label="Description" required fullWidth size="small" />
          </Stack>
        ))}
        <Button type="button" onClick={() => setRows((r) => [...r, { id: r.length }])} sx={addLineItemButtonStyles}>
          + Add line item
        </Button>

        {state?.error && <Alert severity="error">{state.error}</Alert>}
        <SubmitButton pendingLabel="Creating...">Create invoice</SubmitButton>
      </Stack>
    </form>
  );
}
