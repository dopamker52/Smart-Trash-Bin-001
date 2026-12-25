"use client";

import { Clock, MapPin, UserRound } from "lucide-react";
import { BinIllustration } from "@/components/bins/bin-illustration";
import { StatusBadge } from "@/components/bins/status-badge";
import { cn } from "@/lib/cn";
import { formatRelativeTime, formatThaiTime } from "@/lib/format";
import { activityTitle, STATUS_THEME } from "@/lib/status";
import type { BinStatus } from "@/lib/types";
import { useBins } from "@/providers/bin-provider";

const STATUS_HELPER: Record<BinStatus, string> = {
  available: "ยังรองรับขยะได้อีกพอสมควร ไม่ต้องดำเนินการใด ๆ",
  almost_full: "ควรเตรียมถุงรองรับหรือแจ้งทีมเก็บขยะล่วงหน้า",
  full: "ไม่ควรทิ้งขยะเพิ่ม กรุณาแจ้งทีมเก็บขยะโดยเร็ว",
};

interface FocusBinPanelProps {
  now: number;
}

/** แผงไฮไลต์ถังขยะที่กำลังเลือกอยู่ พร้อมภาพประกอบและระดับปริมาณจำลอง */
export function FocusBinPanel({ now }: FocusBinPanelProps) {
  const { selectedBin, updatingBinId, activities } = useBins();
  if (!selectedBin) return null;

  const theme = STATUS_THEME[selectedBin.status];
  const fill = Math.min(100, Math.max(0, selectedBin.fillPercent));
  const isPendingHere = updatingBinId === selectedBin.id;
  const recentForBin = activities
    .filter((activity) => activity.binId === selectedBin.id)
    .slice(0, 2);

  return (
    <section
      aria-labelledby="focus-bin-title"
      aria-busy={isPendingHere || undefined}
      className="h-full overflow-hidden rounded-[28px] border border-[#E2E9E3] bg-white shadow-[0_1px_2px_rgba(15,46,35,0.04),0_18px_40px_-32px_rgba(15,46,35,0.2)]"
    >
      <div className="grid h-full md:grid-cols-[248px_minmax(0,1fr)] xl:grid-cols-[236px_minmax(0,1fr)] 2xl:grid-cols-[272px_minmax(0,1fr)]">
        <div
          className="relative flex min-h-[228px] items-center justify-center overflow-hidden p-4 md:min-h-full"
          style={{ backgroundColor: theme.soft }}
        >
          <div
            aria-hidden="true"
            className="dot-grid absolute right-4 top-4 h-24 w-24 opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-16 -left-14 h-44 w-44 rounded-full border border-black/[0.04]"
          />
          <BinIllustration
            key={`${selectedBin.id}-${selectedBin.status}`}
            status={selectedBin.status}
            fillPercent={selectedBin.fillPercent}
            className="relative z-10 w-full max-w-[228px] md:max-w-[224px] xl:max-w-[212px] 2xl:max-w-[244px]"
          />
        </div>

        <div className="flex min-w-0 flex-col p-5 sm:p-6 xl:p-5 2xl:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <StatusBadge status={selectedBin.status} size="md" showEnglish />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">
              Current Status
            </span>
          </div>

          <h2
            id="focus-bin-title"
            className="mt-4 text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#0F2E23] sm:text-[26px] xl:text-[24px] 2xl:text-[27px]"
          >
            {selectedBin.name}
          </h2>
          <p className="mt-1.5 flex items-start gap-1.5 text-[12.5px] leading-relaxed text-slate-500">
            <MapPin
              aria-hidden="true"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
            />
            {selectedBin.location}
          </p>

          <div className="mt-5">
            <p
              className={cn(
                "text-[17px] font-semibold leading-snug tracking-[-0.01em] sm:text-[18.5px]",
                theme.text,
              )}
            >
              {theme.message}
            </p>
            <p className="mt-1.5 text-[12.5px] leading-[1.65] text-slate-500">
              {STATUS_HELPER[selectedBin.status]}
            </p>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between gap-2 text-[12px]">
              <span className="text-slate-500">
                ปริมาณขยะโดยประมาณ{" "}
                <span className="text-slate-400">(ข้อมูลจำลอง)</span>
              </span>
              <span className="font-mono text-[12.5px] font-medium text-[#132A22]">
                {fill}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={fill}
              aria-label={`ปริมาณขยะโดยประมาณใน${selectedBin.name}`}
              className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#EDF1EE]"
            >
              <div
                className={cn(
                  "h-full rounded-full transition-[width] duration-500 ease-out",
                  theme.bar,
                )}
                style={{ width: `${fill}%` }}
              />
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[9.5px] uppercase tracking-[0.1em] text-slate-400">
              <span>ว่าง</span>
              <span>ครึ่งหนึ่ง</span>
              <span>เต็ม</span>
            </div>
          </div>

          <div className="mt-5">
            <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-slate-400">
              อัปเดตล่าสุดของถังนี้
            </p>
            {recentForBin.length > 0 ? (
              <ul className="mt-2.5 space-y-2">
                {recentForBin.map((activity) => {
                  const activityTheme = STATUS_THEME[activity.toStatus];
                  return (
                    <li
                      key={activity.id}
                      className="flex items-center gap-2 text-[12px] leading-snug"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-1.5 w-1.5 shrink-0 rounded-full",
                          activityTheme.dot,
                        )}
                      />
                      <span className="min-w-0 flex-1 truncate text-slate-600">
                        {activityTitle(activity)}
                      </span>
                      <span className="shrink-0 font-mono text-[10.5px] text-slate-400">
                        {formatThaiTime(activity.timestamp)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-2 text-[12px] text-slate-400">
                ยังไม่มีประวัติสำหรับถังนี้
              </p>
            )}
          </div>

          <div className="mt-auto pt-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#EDF1EE] pt-3.5 text-[11.5px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-slate-400"
                />
                อัปเดต {formatRelativeTime(selectedBin.updatedAt, now)}
              </span>
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <UserRound
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-slate-400"
                />
                <span className="truncate">โดย {selectedBin.updatedBy}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
