"use client";

import { useFormState } from "react-dom";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { SubmitButton } from "@/components/SubmitButton";
import { FormSuccessWatcher } from "@/components/FormSuccessWatcher";
import { createClientAction, type FormState } from "../../actions";
import { clientFormStyles } from "./ClientForm.styles";

const initialState: FormState = null;

export function ClientForm({ onSuccess }: { onSuccess: () => void }) {
  const [state, formAction] = useFormState(createClientAction, initialState);

  return (
    <form action={formAction}>
      <FormSuccessWatcher hasError={!!state?.error} onSuccess={onSuccess} />
      <Stack spacing={2} sx={clientFormStyles}>
        <TextField name="name" label="Client name" required fullWidth autoFocus />
        <TextField name="email" type="email" label="Client email" required fullWidth />
        {state?.error && <Alert severity="error">{state.error}</Alert>}
        <SubmitButton pendingLabel="Adding...">Add client</SubmitButton>
      </Stack>
    </form>
  );
}
