"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1a56db" },
    background: { default: "#f7f8fa" },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: "var(--font-geist-sans, system-ui), -apple-system, sans-serif",
  },
  components: {
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { border: "1px solid #e3e6ea" } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
    },
  },
});
