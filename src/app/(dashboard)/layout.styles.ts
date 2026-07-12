import type { SxProps, Theme } from "@mui/material/styles";

export const pageBackgroundStyles: SxProps<Theme> = {
  minHeight: "100vh",
  bgcolor: "background.default",
};

export const appBarStyles: SxProps<Theme> = {
  borderBottom: "1px solid #e3e6ea",
};

export const toolbarStyles: SxProps<Theme> = {
  gap: 1,
};

export const brandTitleStyles: SxProps<Theme> = {
  mr: 3,
};

export const navLinksStyles: SxProps<Theme> = {
  flexGrow: 1,
};

export const contentContainerStyles: SxProps<Theme> = {
  py: 4,
};
