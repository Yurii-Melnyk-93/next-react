"use client";

import { useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";

// Must be rendered as a child of the <form> — useFormStatus only sees the
// status of the nearest ancestor <form>, not of a sibling.
export function FormSuccessWatcher({ hasError, onSuccess }: { hasError: boolean; onSuccess: () => void }) {
  const { pending } = useFormStatus();
  const wasPending = useRef(false);

  useEffect(() => {
    if (wasPending.current && !pending && !hasError) {
      onSuccess();
    }
    wasPending.current = pending;
  }, [pending, hasError, onSuccess]);

  return null;
}
