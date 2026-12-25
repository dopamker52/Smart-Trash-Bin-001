import { ArrowUpRight, Check, Clock, MapPin } from "lucide-react";
import { BinIllustration } from "@/components/bins/bin-illustration";
import { StatusBadge } from "@/components/bins/status-badge";
import { cn } from "@/lib/cn";
import { formatRelativeTime } from "@/lib/format";
import { STATUS_THEME } from "@/lib/status";
import type { TrashBin } from "@/lib/types";

interface BinCardProps {
  bin: TrashBin;
  selected: boolean;
  disabled?: boolean;
  now: number;
  onSelect: (binId: string) => void;
}

/**
 * การ์ดถังขยะหนึ่งใบในหน้าสถานะถังขยะ
 * ทั้งใบกดเลือกได้ผ่านปุ่ม overlay เพื่อคงโครงสร้าง HTML แบบ semantic
 */
export function BinCard({
  bin,
  selected,
  disabled = false,
  now,
  onSelect,
}: BinCardProps) {
  const theme = STATUS_THEME[bin.status];
  const fill = Math.min(100, Math.max(0, bin.fillPercent));

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-[24px] border bg-white p-4 shadow-[0_1px_2px_rgba(15,46,35,0.04)] transition-[border-color,box-shadow,transform] duration-200 sm:p-5",
        selected
          ? "border-[#0F2E23] shadow-[0_0_0_3px_rgba(15,46,35,0.08),0_18px_36px_-26px_rgba(15,46,35,0.3)]"
          : "border-[#E2E9E3] hover:-translate-y-0.5 hover:border-[#BFD2C5] hover:shadow-[0_18px_36px_-26px_rgba(15,46,35,0.28)]",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <StatusBadge status={bin.status} />
        {selected ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2E23] px-2.5 py-1 text-[10.5px] font-semibold leading-none text-white">
            <Check aria-hidden="true" className="h-3 w-3" strokeWidth={2.6} />
            กำลังเลือก
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="grid h-7 w-7 place-items-center rounded-full text-slate-300 transition-colors group-hover:bg-[#F1F5F2] group-hover:text-[#3F6654]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        )}
      </div>

      <div className="mt-4 flex items-center gap-3.5 sm:gap-4">
        <div
          className="grid h-[104px] w-[104px] shrink-0 place-items-center overflow-hidden rounded-[20px] sm:h-[120px] sm:w-[120px]"
          style={{ backgroundColor: theme.soft }}
        >
          <BinIllustration
            status={bin.status}
            fillPercent={bin.fillPercent}
            className="w-[104px] sm:w-[122px]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-[#0F2E23] sm:text-[16.5px]">
            {bin.name}
          </h3>
          <p className="mt-1.5 flex items-start gap-1.5 text-[12px] leading-[1.5] text-slate-500">
            <MapPin
              aria-hidden="true"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
            />
            <span>{bin.location}</span>
          </p>
          <p
            className={cn(
              "mt-2.5 text-[12.5px] font-medium leading-snug",
              theme.text,
            )}
          >
            {theme.message}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-2 text-[11.5px]">
          <span className="text-slate-400">
            ปริมาณโดยประมาณ <span className="text-slate-300">· ข้อมูลจำลอง</span>
          </span>
          <span className="font-mono text-[12px] font-medium text-[#132A22]">
            {fill}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={fill}
          aria-label={`ปริมาณขยะโดยประมาณใน${bin.name}`}
          className="mt-2 h-2 overflow-hidden rounded-full bg-[#EEF2EF]"
        >
          <div
            className={cn(
              "h-full rounded-full transition-[width] duration-500 ease-out",
              theme.bar,
            )}
            style={{ width: `${fill}%` }}
          />
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-t border-[#EEF2EF] pt-3 text-[11.5px] text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Clock aria-hidden="true" className="h-3.5 w-3.5" />
          {formatRelativeTime(bin.updatedAt, now)}
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1 font-medium transition-colors",
            selected
              ? "text-[#15803D]"
              : "text-slate-400 group-hover:text-[#3F6654]",
          )}
        >
          {selected ? "แสดงในแผงอัปเดต" : "เลือกถังนี้"}
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </span>
      </div>

      <button
        type="button"
        onClick={() => onSelect(bin.id)}
        disabled={disabled}
        aria-pressed={selected}
        aria-label={`เลือก${bin.name}เพื่อดูและอัปเดตสถานะ (สถานะปัจจุบัน: ${theme.label})`}
        className="absolute inset-0 z-10 rounded-[24px] disabled:cursor-wait"
      >
        <span className="sr-only">เลือก {bin.name}</span>
      </button>
    </article>
  );
}
