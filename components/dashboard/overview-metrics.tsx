import {
  CircleCheck,
  Siren,
  Trash2,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { BinCounts } from "@/lib/types";

interface OverviewMetricsProps {
  counts: BinCounts;
}

interface MetricCell {
  key: keyof Pick<BinCounts, "total" | "available" | "almostFull" | "full">;
  label: string;
  value: number;
  hint: string;
  dot: string;
  icon: LucideIcon;
  iconClass: string;
}

export function OverviewMetrics({ counts }: OverviewMetricsProps) {
  const cells: MetricCell[] = [
    {
      key: "total",
      label: "ถังขยะทั้งหมด",
      value: counts.total,
      hint: "จุดติดตั้งทั่วโรงเรียน",
      dot: "bg-slate-300",
      icon: Trash2,
      iconClass: "text-slate-300",
    },
    {
      key: "available",
      label: "พร้อมใช้งาน",
      value: counts.available,
      hint: "ถังขยะยังใช้งานได้",
      dot: "bg-[#16A34A]",
      icon: CircleCheck,
      iconClass: "text-[#86CF9C]",
    },
    {
      key: "almostFull",
      label: "ใกล้เต็ม",
      value: counts.almostFull,
      hint: "ควรเตรียมเก็บล่วงหน้า",
      dot: "bg-[#EAB308]",
      icon: TriangleAlert,
      iconClass: "text-[#E3C25A]",
    },
    {
      key: "full",
      label: "เต็ม",
      value: counts.full,
      hint: "ต้องเก็บขยะทันที",
      dot: "bg-[#EF4444]",
      icon: Siren,
      iconClass: counts.full > 0 ? "text-[#F09595]" : "text-slate-300",
    },
  ];

  return (
    <section
      aria-label="สรุปจำนวนถังขยะ"
      className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-[#E2E9E3] bg-[#E2E9E3] shadow-[0_1px_2px_rgba(15,46,35,0.04)] lg:grid-cols-4"
    >
      {cells.map((cell) => {
        const Icon = cell.icon;
        return (
          <div key={cell.key} className="bg-white px-4 py-4 sm:px-6 sm:py-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[12px] font-medium text-slate-500 sm:text-[12.5px]">
                <span
                  aria-hidden="true"
                  className={cn("h-2 w-2 shrink-0 rounded-full", cell.dot)}
                />
                {cell.label}
              </span>
              <Icon
                aria-hidden="true"
                className={cn("h-4 w-4 shrink-0", cell.iconClass)}
                strokeWidth={1.9}
              />
            </div>
            <p className="mt-3 flex items-baseline gap-1.5">
              <span className="text-[32px] font-semibold leading-none tracking-[-0.04em] text-[#0F2E23] tabular-nums sm:text-[36px]">
                {cell.value}
              </span>
              <span className="text-[12.5px] text-slate-400">ถัง</span>
            </p>
            <p className="mt-2.5 text-[11.5px] leading-snug text-slate-400 sm:text-[12px]">
              {cell.hint}
            </p>
          </div>
        );
      })}
    </section>
  );
}
