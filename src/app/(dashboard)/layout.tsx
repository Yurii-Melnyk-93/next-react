import type { ReactNode } from "react";
import Link from "next/link";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { logoutAction } from "../(auth)/actions";
import {
  appBarStyles,
  brandTitleStyles,
  contentContainerStyles,
  navLinksStyles,
  pageBackgroundStyles,
  toolbarStyles,
} from "./layout.styles";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Box sx={pageBackgroundStyles}>
      <AppBar position="static" color="inherit" elevation={0} sx={appBarStyles}>
        <Toolbar sx={toolbarStyles}>
          <Typography variant="h6" fontWeight={700} sx={brandTitleStyles}>
            DocPay
          </Typography>
          <Stack direction="row" spacing={1} sx={navLinksStyles}>
            <Button component={Link} href="/invoices" color="inherit">
              Invoices
            </Button>
            <Button component={Link} href="/clients" color="inherit">
              Clients
            </Button>
          </Stack>
          <form action={logoutAction}>
            <Button type="submit" color="inherit">
              Log out
            </Button>
          </form>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={contentContainerStyles}>
        {children}
      </Container>
    </Box>
  );
}
