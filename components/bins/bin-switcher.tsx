"use client";

import { useEffect, useRef } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { STATUS_THEME } from "@/lib/status";
import { useBins } from "@/providers/bin-provider";

interface BinSwitcherProps {
  className?: string;
}

/** แถบเลือกถังขยะที่ใช้ร่วมกันระหว่างหน้าภาพรวมและหน้าสถานะถังขยะ */
export function BinSwitcher({ className }: BinSwitcherProps) {
  const { bins, selectedBinId, selectBin, updatingBinId, ready } = useBins();
  const isUpdating = updatingBinId !== null;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);

  // บนจอแคบ แถบเลือกถังเลื่อนแนวนอนได้: เลื่อนให้ปุ่มที่ถูกเลือกอยู่ในสายตาเสมอ
  // โดยไม่แตะการเลื่อนแนวตั้งของหน้า
  useEffect(() => {
    if (!ready) return;
    const scroller = scrollerRef.current;
    const button = selectedRef.current;
    if (!scroller || !button) return;

    const frame = window.requestAnimationFrame(() => {
      const view = scroller.getBoundingClientRect();
      const target = button.getBoundingClientRect();
      if (target.left < view.left) {
        scroller.scrollLeft -= view.left - target.left + 8;
      } else if (target.right > view.right) {
        scroller.scrollLeft += target.right - view.right + 8;
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [ready, selectedBinId]);

  return (
    <div className={className}>
      <p id="bin-switcher-label" className="text-[12.5px] text-slate-500">
        เลือกถังขยะเพื่อดูรายละเอียดหรืออัปเดตสถานะ
      </p>
      <div
        ref={scrollerRef}
        className="scrollbar-none -mx-1 mt-2.5 overflow-x-auto px-1 pb-1"
      >
        <div
          role="group"
          aria-labelledby="bin-switcher-label"
          aria-busy={!ready || undefined}
          className="inline-flex w-max items-center gap-1 rounded-2xl border border-[#E1E8E2] bg-white p-1.5 shadow-[0_1px_2px_rgba(15,46,35,0.04)]"
        >
          {bins.map((bin) => {
            const selected = bin.id === selectedBinId;
            const pending = updatingBinId === bin.id;
            const theme = STATUS_THEME[bin.status];

            return (
              <button
                key={bin.id}
                ref={selected ? selectedRef : undefined}
                type="button"
                onClick={() => selectBin(bin.id)}
                aria-pressed={selected}
                aria-busy={pending || undefined}
                aria-disabled={isUpdating || undefined}
                title={`${bin.name} · ${theme.label}`}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-xl px-3.5 text-[13px] font-medium transition-colors duration-150",
                  selected
                    ? "bg-[#0F2E23] text-white shadow-[0_6px_14px_-8px_rgba(15,46,35,0.7)]"
                    : "text-slate-600 hover:bg-[#F1F5F2] hover:text-[#132A22]",
                  isUpdating && !selected && "cursor-wait opacity-55",
                  isUpdating && selected && "cursor-wait",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    theme.dot,
                    selected &&
                      "ring-2 ring-white/30 ring-offset-2 ring-offset-[#0F2E23]",
                  )}
                />
                <span className="whitespace-nowrap">{bin.shortName}</span>
                {pending ? (
                  <LoaderCircle
                    aria-hidden="true"
                    className="h-3.5 w-3.5 animate-spin"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
