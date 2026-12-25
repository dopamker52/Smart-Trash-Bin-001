"use client";

import { useState } from "react";
import {
  Check,
  CheckCheck,
  Info,
  LoaderCircle,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { StatusBadge } from "@/components/bins/status-badge";
import { cn } from "@/lib/cn";
import { isSameAction, STATUS_THEME } from "@/lib/status";
import type { BinAction, BinStatus } from "@/lib/types";
import { useBins } from "@/providers/bin-provider";

const STATUS_OPTIONS: Array<{
  action: BinStatus;
  hint: string;
}> = [
  { action: "available", hint: "พร้อมใช้งาน · Available" },
  { action: "almost_full", hint: "ควรเตรียมเก็บ · Almost Full" },
  { action: "full", hint: "ต้องเก็บทันที · Full" },
];

interface BinControlPanelProps {
  className?: string;
  /** ใช้เป็น anchor สำหรับปุ่ม "อัปเดตสถานะ" ในหน้าภาพรวม */
  id?: string;
}

/**
 * แผงควบคุมสำหรับหัวหน้าห้อง: เปลี่ยนสถานะถังที่เลือกอยู่ หรือกดเก็บขยะเรียบร้อย
 * การเปลี่ยนสถานะจะอัปเดตทุกหน้าแบบทันทีผ่าน BinProvider
 */
export function BinControlPanel({
  className,
  id = "update-panel",
}: BinControlPanelProps) {
  const { selectedBin, updatingBinId, updateBinStatus } = useBins();
  const [pendingAction, setPendingAction] = useState<BinAction | null>(null);

  if (!selectedBin) return null;

  const isUpdating = updatingBinId !== null;
  const isPendingHere = updatingBinId === selectedBin.id;

  const handleAction = async (action: BinAction) => {
    if (isUpdating) return;
    setPendingAction(action);
    try {
      await updateBinStatus(selectedBin.id, action);
    } finally {
      setPendingAction(null);
    }
  };

  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby="update-panel-title"
      className={cn(
        "scroll-mt-24 rounded-[28px] border border-[#E2E9E3] bg-white p-5 shadow-[0_1px_2px_rgba(15,46,35,0.04),0_18px_40px_-32px_rgba(15,46,35,0.22)] focus:outline-none sm:p-6 xl:p-5 2xl:p-6",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#15803D]">
            <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
            Admin Control
          </p>
          <h2
            id="update-panel-title"
            className="mt-2 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0F2E23]"
          >
            อัปเดตสถานะถังขยะ
          </h2>
          <p className="mt-1.5 text-[12px] leading-none text-slate-400">
            สำหรับหัวหน้าห้อง · อัปเดตได้ทันทีทุกหน้า
          </p>
        </div>
        <span
          aria-hidden="true"
          title="สำหรับหัวหน้าห้อง"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-[14px] bg-[#F1F6F2] text-[#3F6654] ring-1 ring-inset ring-[#E1EAE3]"
        >
          <UserRound className="h-[18px] w-[18px]" />
        </span>
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-3 rounded-2xl bg-[#F6F9F6] px-3.5 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-[13.5px] font-semibold leading-tight text-[#132A22]">
            {selectedBin.name}
          </p>
          <p className="mt-1.5 truncate text-[11.5px] leading-none text-slate-400">
            {selectedBin.location}
          </p>
        </div>
        <StatusBadge status={selectedBin.status} />
      </div>

      <p className="mt-4 text-[12.5px] font-medium text-slate-500">
        เลือกสถานะล่าสุดของถังนี้
      </p>

      <div className="mt-2 space-y-1.5" role="group" aria-label="ตัวเลือกสถานะถังขยะ">
        {STATUS_OPTIONS.map((option) => {
          const optionTheme = STATUS_THEME[option.action];
          const isCurrent = isSameAction(selectedBin.status, option.action);
          const isPending = isPendingHere && pendingAction === option.action;

          return (
            <button
              key={option.action}
              type="button"
              onClick={() => void handleAction(option.action)}
              aria-pressed={isCurrent}
              aria-busy={isPending || undefined}
              aria-disabled={isUpdating || undefined}
              aria-label={`${optionTheme.actionLabel} — ${option.hint}`}
              className={cn(
                "group flex min-h-[58px] w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-[background-color,border-color,box-shadow,opacity] duration-150",
                isCurrent ? optionTheme.buttonActive : optionTheme.buttonIdle,
                isUpdating && !isPending && "cursor-wait opacity-55",
                isPending && "cursor-wait",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 bg-white transition-colors",
                  !isCurrent && !isPending && "opacity-75",
                )}
                style={{ borderColor: optionTheme.accent }}
              >
                {isPending ? (
                  <LoaderCircle className="h-3.5 w-3.5 animate-spin text-[#0F2E23]" />
                ) : isCurrent ? (
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: optionTheme.accent }}
                  />
                ) : null}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-[14.5px] font-semibold leading-snug text-[#132A22]">
                  {optionTheme.actionLabel}
                </span>
                <span className="mt-1 block text-[11.5px] leading-snug text-slate-400">
                  {isPending ? "กำลังบันทึกสถานะ…" : option.hint}
                </span>
              </span>

              {isCurrent && !isPending ? (
                <span
                  title="สถานะปัจจุบัน"
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/85 text-[#3F6654] ring-1 ring-inset ring-black/[0.06]"
                >
                  <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.5} />
                  <span className="sr-only">สถานะปัจจุบัน</span>
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="my-3.5 flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-[#E9EEEA]" />
        <span className="text-[11.5px] text-slate-400">หรือ เมื่อจัดการขยะแล้ว</span>
        <span className="h-px flex-1 bg-[#E9EEEA]" />
      </div>

      <button
        type="button"
        onClick={() => void handleAction("collected")}
        aria-busy={isPendingHere && pendingAction === "collected" ? true : undefined}
        aria-disabled={isUpdating || undefined}
        className={cn(
          "flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#0F2E23] px-4 text-[14.5px] font-semibold text-white shadow-[0_10px_20px_-14px_rgba(15,46,35,0.8)] transition-[background-color,transform,opacity] duration-150 hover:bg-[#184534] active:scale-[0.995] active:bg-[#0B231A]",
          isUpdating && "cursor-wait opacity-75",
        )}
      >
        {isPendingHere && pendingAction === "collected" ? (
          <>
            <LoaderCircle aria-hidden="true" className="h-[18px] w-[18px] animate-spin" />
            กำลังบันทึก…
          </>
        ) : (
          <>
            <CheckCheck aria-hidden="true" className="h-[18px] w-[18px]" />
            เก็บขยะเรียบร้อย
          </>
        )}
      </button>

      <p className="mt-3 flex items-start gap-2 text-[12px] leading-[1.6] text-slate-400">
        <Info
          aria-hidden="true"
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
        />
        <span>
          ทุกการเปลี่ยนแปลงถูกบันทึกในประวัติและเพิ่มการแจ้งเตือนใหม่ทันที
        </span>
      </p>

      <span className="sr-only" role="status" aria-live="polite">
        {isPendingHere && pendingAction ? "กำลังบันทึกการเปลี่ยนแปลงสถานะ" : ""}
      </span>
    </section>
  );
}
