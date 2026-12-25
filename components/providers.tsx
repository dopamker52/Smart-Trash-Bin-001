"use client";

import type { ReactNode } from "react";
import { BinProvider } from "@/providers/bin-provider";
import { ToastProvider } from "@/providers/toast-provider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <BinProvider>{children}</BinProvider>
    </ToastProvider>
  );
}
