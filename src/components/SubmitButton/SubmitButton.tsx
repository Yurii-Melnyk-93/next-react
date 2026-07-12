"use client";

import { useFormStatus } from "react-dom";
import Button, { type ButtonProps } from "@mui/material/Button";
import { submitButtonStyles } from "./SubmitButton.styles";

type SubmitButtonProps = Omit<ButtonProps, "type" | "disabled"> & {
  pendingLabel: string;
  children: string;
};

export function SubmitButton({ pendingLabel, children, variant = "contained", sx, ...rest }: SubmitButtonProps) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      variant={variant}
      sx={[submitButtonStyles, ...(Array.isArray(sx) ? sx : [sx]).filter(Boolean)]}
      {...rest}
    >
      {pending ? pendingLabel : children}
    </Button>
  );
}
