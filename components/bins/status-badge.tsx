import { cn } from "@/lib/cn";
import { STATUS_THEME } from "@/lib/status";
import type { BinStatus } from "@/lib/types";

interface StatusBadgeProps {
  status: BinStatus;
  size?: "sm" | "md";
  showEnglish?: boolean;
  className?: string;
}

/** ป้ายสถานะสีเขียว / เหลือง / แดง พร้อมจุดบอกสถานะ */
export function StatusBadge({
  status,
  size = "sm",
  showEnglish = false,
  className,
}: StatusBadgeProps) {
  const theme = STATUS_THEME[status];

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full font-semibold leading-none",
        theme.badge,
        size === "md" ? "px-3 py-1.5 text-[13px]" : "px-2.5 py-1 text-xs",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-2 w-2 shrink-0 rounded-full",
          theme.dot,
          status === "full" && "ring-[3px] ring-[#EF4444]/15",
          status === "almost_full" && "ring-[3px] ring-[#EAB308]/20",
          status === "available" && "ring-[3px] ring-[#16A34A]/15",
        )}
      />
      <span>{theme.label}</span>
      {showEnglish ? (
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] opacity-60">
          {theme.englishLabel}
        </span>
      ) : null}
    </span>
  );
}
