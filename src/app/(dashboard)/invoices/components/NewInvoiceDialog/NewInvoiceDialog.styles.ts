import type { SxProps, Theme } from "@mui/material/styles";

// Wrapper span is required: disabled buttons don't fire the mouse events a Tooltip listens for.
export const disabledButtonWrapperStyles: SxProps<Theme> = {
  display: "inline-block",
};
