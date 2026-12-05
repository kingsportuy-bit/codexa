"use client";

import { ArrowUpRight } from "lucide-react";
import { useChatWidget } from "./ChatWidget";

export function ContactTrigger({ className = "" }: { className?: string }) {
  const { open } = useChatWidget();
  return (
    <button type="button" onClick={open} className={className}>
      Abrir conversación <ArrowUpRight aria-hidden="true" />
    </button>
  );
}
