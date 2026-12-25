import Link from "next/link";
import { ArrowUpRight, History } from "lucide-react";
import { StatusBadge } from "@/components/bins/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { getActivityVisual } from "@/lib/activity-meta";
import { cn } from "@/lib/cn";
import { formatThaiTime } from "@/lib/format";
import { activityTitle } from "@/lib/status";
import type { Activity } from "@/lib/types";

interface RecentActivityPanelProps {
  activities: Activity[];
}

/** สรุปความเคลื่อนไหวล่าสุด 4 รายการบนหน้าภาพรวม */
export function RecentActivityPanel({ activities }: RecentActivityPanelProps) {
  const recent = activities.slice(0, 4);

  return (
    <section
      aria-labelledby="recent-activity-title"
      className="flex h-full flex-col rounded-[28px] border border-[#E2E9E3] bg-white shadow-[0_1px_2px_rgba(15,46,35,0.04),0_18px_40px_-32px_rgba(15,46,35,0.18)]"
    >
      <header className="flex items-center justify-between gap-3 px-5 pb-1 pt-5 sm:px-6 sm:pt-6">
        <div className="min-w-0">
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#15803D]">
            Recent Activity
          </p>
          <h2
            id="recent-activity-title"
            className="mt-1.5 text-[18px] font-semibold leading-tight tracking-[-0.015em] text-[#0F2E23]"
          >
            ความเคลื่อนไหวล่าสุด
          </h2>
        </div>
        <Link
          href="/history"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-3 text-[12.5px] font-medium text-[#3F6654] transition-colors hover:bg-[#F1F5F2] hover:text-[#0F2E23]"
        >
          ดูทั้งหมด
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </header>

      {recent.length === 0 ? (
        <EmptyState
          icon={History}
          title="ยังไม่มีความเคลื่อนไหว"
          description="เมื่อมีการอัปเดตสถานะถังขยะ รายการล่าสุดจะแสดงที่นี่"
        />
      ) : (
        <ul className="mt-2 divide-y divide-[#EEF2EF] px-5 pb-2 sm:px-6">
          {recent.map((activity) => {
            const visual = getActivityVisual(activity);
            const Icon = visual.icon;
            return (
              <li key={activity.id} className="flex items-start gap-3.5 py-3.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl",
                    visual.wrap,
                  )}
                >
                  <Icon className="h-[17px] w-[17px]" strokeWidth={2} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-medium leading-snug text-[#132A22]">
                    {activityTitle(activity)}
                    <span className="font-normal text-slate-400">
                      {" "}
                      · {activity.binShortName}
                    </span>
                  </p>
                  <p className="mt-1 truncate text-[11.5px] leading-snug text-slate-400">
                    {formatThaiTime(activity.timestamp)} · โดย {activity.actor}
                  </p>
                </div>
                <StatusBadge
                  status={activity.toStatus}
                  className="hidden shrink-0 sm:inline-flex"
                />
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
