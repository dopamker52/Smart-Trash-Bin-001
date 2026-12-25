"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Siren,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { formatRelativeTime } from "@/lib/format";
import type { OverallLevel } from "@/lib/types";
import { useBins } from "@/providers/bin-provider";

const BANNER_STYLE: Record<
  OverallLevel,
  {
    wrap: string;
    iconWrap: string;
    title: string;
    desc: string;
    button: string;
    icon: LucideIcon;
  }
> = {
  critical: {
    wrap: "border-[#F3C8C4] bg-[#FEF5F4]",
    iconWrap: "bg-white text-[#B91C1C] ring-[#F3C8C4]",
    title: "text-[#7F1D1D]",
    desc: "text-[#98514C]",
    button:
      "border-[#EDC0BC] bg-white text-[#7F1D1D] hover:border-[#E3A9A4] hover:bg-[#FFF9F8]",
    icon: Siren,
  },
  attention: {
    wrap: "border-[#EFDB9A] bg-[#FEF9EA]",
    iconWrap: "bg-white text-[#A16207] ring-[#EFDB9A]",
    title: "text-[#713F12]",
    desc: "text-[#8A6A34]",
    button:
      "border-[#E8D28A] bg-white text-[#713F12] hover:border-[#DCBF68] hover:bg-[#FFFCF3]",
    icon: TriangleAlert,
  },
  clear: {
    wrap: "border-[#C4E5CC] bg-[#F3FAF4]",
    iconWrap: "bg-white text-[#15803D] ring-[#C4E5CC]",
    title: "text-[#14532D]",
    desc: "text-[#4D7259]",
    button:
      "border-[#BFDFC7] bg-white text-[#14532D] hover:border-[#A4D2B0] hover:bg-[#FAFDFB]",
    icon: CircleCheck,
  },
};

interface OverviewAlertProps {
  now: number;
}

/** แถบสถานะรวมของโรงเรียน พร้อมทางลัดไปยังถังที่ต้องดำเนินการ */
export function OverviewAlert({ now }: OverviewAlertProps) {
  const {
    bins,
    counts,
    overallLevel,
    lastUpdatedAt,
    selectBin,
    updatingBinId,
  } = useBins();

  const style = BANNER_STYLE[overallLevel];
  const Icon = style.icon;

  const fullBins = bins.filter((bin) => bin.status === "full");
  const almostBins = bins.filter((bin) => bin.status === "almost_full");
  const targetBin = overallLevel === "critical" ? fullBins[0] : almostBins[0];

  const title =
    overallLevel === "critical"
      ? `ต้องดำเนินการ · มีถังขยะเต็ม ${counts.full} ถัง`
      : overallLevel === "attention"
        ? `ควรเตรียมเก็บ · มีถังขยะใกล้เต็ม ${counts.almostFull} ถัง`
        : "ทุกถังพร้อมใช้งาน";

  const description =
    overallLevel === "critical"
      ? `${fullBins.map((bin) => bin.name).join(" และ ")}เต็มแล้ว กรุณาเก็บขยะ หรือกด «เก็บขยะเรียบร้อย» เมื่อจัดการเสร็จ`
      : overallLevel === "attention"
        ? `${almostBins.map((bin) => bin.name).join(" และ ")}ใกล้เต็ม ควรเตรียมเก็บขยะล่วงหน้า`
        : `${counts.total} ถังในโรงเรียนยังใช้งานได้ตามปกติ · อัปเดตล่าสุด ${formatRelativeTime(lastUpdatedAt ?? now, now)}`;

  const handleFocusBin = () => {
    if (!targetBin) return;
    selectBin(targetBin.id);
    const panel = document.getElementById("update-panel");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panel?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
    panel?.focus({ preventScroll: true });
  };

  return (
    <section
      aria-label="สถานะรวมของโรงเรียน"
      aria-live="polite"
      className={cn(
        "fade-up flex flex-col gap-4 rounded-[22px] border px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-5",
        style.wrap,
      )}
    >
      <div className="flex min-w-0 items-start gap-3.5">
        <span
          aria-hidden="true"
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-[14px] ring-1 ring-inset",
            style.iconWrap,
          )}
        >
          <Icon className="h-[19px] w-[19px]" strokeWidth={2.1} />
        </span>
        <div className="min-w-0">
          <p className={cn("text-[14px] font-semibold leading-snug", style.title)}>
            {title}
          </p>
          <p className={cn("mt-1 text-[12.5px] leading-[1.6]", style.desc)}>
            {description}
          </p>
        </div>
      </div>

      {overallLevel === "clear" ? (
        <Link
          href="/status"
          className={cn(
            "inline-flex h-10 shrink-0 items-center justify-center gap-1.5 self-start rounded-xl border px-3.5 text-[12.5px] font-medium transition-colors sm:self-auto",
            style.button,
          )}
        >
          ดูสถานะทั้งหมด
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      ) : (
        <button
          type="button"
          onClick={handleFocusBin}
          aria-disabled={updatingBinId !== null || undefined}
          className={cn(
            "inline-flex h-10 shrink-0 items-center justify-center gap-1.5 self-start rounded-xl border px-3.5 text-[12.5px] font-medium transition-colors sm:self-auto",
            style.button,
            updatingBinId !== null && "cursor-wait opacity-60",
          )}
        >
          {overallLevel === "critical" ? "ไปที่ถังที่เต็ม" : "ไปที่ถังที่ใกล้เต็ม"}
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      )}
    </section>
  );
}
