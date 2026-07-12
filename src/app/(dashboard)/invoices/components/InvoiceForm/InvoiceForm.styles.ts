import type { SxProps, Theme } from "@mui/material/styles";

export const invoiceFormStyles: SxProps<Theme> = {
  pt: 1,
};

export const lineItemsHeadingStyles: SxProps<Theme> = {
  fontWeight: 600,
};

export const itemRowStyles: SxProps<Theme> = {
  flexWrap: "wrap",
};

// Hides the native up/down spinner on number inputs across browsers.
const noSpinnerStyles: SxProps<Theme> = {
  "& input[type=number]": {
    MozAppearance: "textfield",
  },
  "& input[type=number]::-webkit-outer-spin-button": {
    WebkitAppearance: "none",
    margin: 0,
  },
  "& input[type=number]::-webkit-inner-spin-button": {
    WebkitAppearance: "none",
    margin: 0,
  },
};

export const quantityFieldStyles: SxProps<Theme> = {
  width: 100,
  ...noSpinnerStyles,
};

export const priceFieldStyles: SxProps<Theme> = {
  width: 130,
  ...noSpinnerStyles,
};

export const addLineItemButtonStyles: SxProps<Theme> = {
  alignSelf: "flex-start",
};
