import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { heroContainerStyles, heroContentStyles } from "./page.styles";

export default function HomePage() {
  return (
    <Container maxWidth="sm">
      <Box sx={heroContainerStyles}>
        <Stack spacing={3} sx={heroContentStyles}>
          <Typography variant="h3" fontWeight={700}>
            DocPay Invoicing
          </Typography>
          <Typography color="text.secondary">
            Pet project scaffold — see README.md for the roadmap.
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button component={Link} href="/login" variant="outlined">
              Log in
            </Button>
            <Button component={Link} href="/signup" variant="contained">
              Sign up
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Container>
  );
}
