"use client";

import { RefreshCw } from "lucide-react";
import { BinCard } from "@/components/bins/bin-card";
import { BinControlPanel } from "@/components/bins/bin-control-panel";
import { BinSwitcher } from "@/components/bins/bin-switcher";
import { PageHeader } from "@/components/ui/page-header";
import { PageLoading } from "@/components/ui/page-loading";
import { useNow } from "@/hooks/use-now";
import { cn } from "@/lib/cn";
import { formatRelativeTime } from "@/lib/format";
import { STATUS_ORDER, STATUS_THEME } from "@/lib/status";
import { useBins } from "@/providers/bin-provider";

/** หน้าสถานะถังขยะ: การ์ดทุกถัง + แผงอัปเดตสำหรับหัวหน้าห้อง */
export function StatusView() {
  const {
    ready,
    bins,
    selectedBinId,
    selectBin,
    lastUpdatedAt,
    updatingBinId,
  } = useBins();
  const now = useNow(30_000);

  if (!ready) {
    return <PageLoading variant="status" />;
  }

  const isUpdating = updatingBinId !== null;

  const handleSelect = (binId: string) => {
    if (isUpdating) return;
    const changed = binId !== selectedBinId;
    selectBin(binId);

    // บนหน้าจอที่แผงอัปเดตอยู่ด้านบนการ์ด ให้เลื่อนกลับไปที่แผงเมื่อผู้ใช้เลือกถังใหม่
    if (changed && window.matchMedia("(max-width: 1279px)").matches) {
      const panel = document.getElementById("update-panel");
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      panel?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      panel?.focus({ preventScroll: true });
    }
  };

  return (
    <div className="space-y-5 lg:space-y-6">
      <PageHeader
        eyebrow="Trash Status"
        title="สถานะถังขยะทุกจุด"
        description="ตรวจสอบสถานะล่าสุดของถังขยะแต่ละใบ เลือกถังที่ต้องการแล้วอัปเดตสถานะได้ทันที การเปลี่ยนแปลงจะแสดงในทุกหน้าโดยไม่ต้องรีเฟรช"
        actions={
          lastUpdatedAt ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E1E8E2] bg-white px-3.5 py-2 text-[12.5px] text-slate-500">
              <RefreshCw
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[#3B6B55]"
              />
              <span className="font-medium text-[#3F6654]">อัปเดตล่าสุด</span>
              {formatRelativeTime(lastUpdatedAt, now)}
            </span>
          ) : undefined
        }
      />

      <div className="fade-up space-y-4">
        <ul
          aria-label="ความหมายของสีสถานะ"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-slate-500"
        >
          {STATUS_ORDER.map((status) => {
            const theme = STATUS_THEME[status];
            return (
              <li key={status} className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn("h-2 w-2 rounded-full", theme.dot)}
                />
                <span className="font-medium text-[#3F5B4C]">{theme.label}</span>
                <span className="text-slate-400">— {theme.message}</span>
              </li>
            );
          })}
        </ul>

        <BinSwitcher />
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        <section
          aria-label="รายการถังขยะทั้งหมด"
          className="order-2 min-w-0 xl:order-1 xl:col-span-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {bins.map((bin) => (
              <BinCard
                key={bin.id}
                bin={bin}
                selected={bin.id === selectedBinId}
                disabled={isUpdating}
                now={now}
                onSelect={handleSelect}
              />
            ))}
          </div>
          <p className="mt-3 px-1 text-[12px] leading-relaxed text-slate-400">
            ปริมาณขยะเป็นค่าประมาณจากสถานะที่ถูกเลือกในโหมดสาธิต ไม่ได้อ่านจากเซนเซอร์จริง
          </p>
        </section>

        <aside className="order-1 min-w-0 xl:order-2 xl:col-span-4">
          <div className="xl:sticky xl:top-[96px]">
            <BinControlPanel />
          </div>
        </aside>
      </div>
    </div>
  );
}
