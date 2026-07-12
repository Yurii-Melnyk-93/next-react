"use client";

import { useFormState } from "react-dom";
import Link from "next/link";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { SubmitButton } from "@/components/SubmitButton";
import { loginAction, type FormState } from "../actions";
import { loginFooterStyles, loginPageContainerStyles, loginPaperStyles, loginTitleStyles } from "./page.styles";

const initialState: FormState = null;

export default function LoginPage() {
  const [state, formAction] = useFormState(loginAction, initialState);

  return (
    <Container maxWidth="xs">
      <Box sx={loginPageContainerStyles}>
        <Paper sx={loginPaperStyles}>
          <Typography variant="h5" fontWeight={700} sx={loginTitleStyles}>
            Log in
          </Typography>
          <form action={formAction}>
            <Stack spacing={2}>
              <TextField name="email" type="email" label="Email" required fullWidth autoFocus />
              <TextField name="password" type="password" label="Password" required fullWidth />
              {state?.error && <Alert severity="error">{state.error}</Alert>}
              <SubmitButton pendingLabel="Logging in...">Log in</SubmitButton>
            </Stack>
          </form>
          <Typography sx={loginFooterStyles} variant="body2">
            No account yet? <Link href="/signup">Sign up</Link>
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
}
