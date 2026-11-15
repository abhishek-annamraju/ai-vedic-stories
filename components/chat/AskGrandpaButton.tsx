"use client";

import { Button, type ButtonVariant } from "@/components/ui/Button";
import { useChat } from "@/lib/chat-store";

/** Opens the Ask Grandpa window from anywhere on a page. */
export function AskGrandpaButton({ variant = "soft", label = "💬 Ask Grandpa a question" }: { variant?: ButtonVariant; label?: string }) {
  const setOpen = useChat((s) => s.setOpen);
  return (
    <Button variant={variant} onClick={() => setOpen(true)}>
      {label}
    </Button>
  );
}
