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
import { signupAction, type FormState } from "../actions";
import { signupFooterStyles, signupPageContainerStyles, signupPaperStyles, signupTitleStyles } from "./page.styles";

const initialState: FormState = null;

export default function SignupPage() {
  const [state, formAction] = useFormState(signupAction, initialState);

  return (
    <Container maxWidth="xs">
      <Box sx={signupPageContainerStyles}>
        <Paper sx={signupPaperStyles}>
          <Typography variant="h5" fontWeight={700} sx={signupTitleStyles}>
            Create your organization
          </Typography>
          <form action={formAction}>
            <Stack spacing={2}>
              <TextField name="organizationName" label="Organization name" required fullWidth autoFocus />
              <TextField name="email" type="email" label="Email" required fullWidth />
              <TextField
                name="password"
                type="password"
                label="Password"
                required
                fullWidth
                inputProps={{ minLength: 8 }}
                helperText="At least 8 characters"
              />
              {state?.error && <Alert severity="error">{state.error}</Alert>}
              <SubmitButton pendingLabel="Creating...">Sign up</SubmitButton>
            </Stack>
          </form>
          <Typography sx={signupFooterStyles} variant="body2">
            Already have an account? <Link href="/login">Log in</Link>
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
}
