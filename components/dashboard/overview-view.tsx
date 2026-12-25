"use client";

import { FlaskConical, RefreshCw } from "lucide-react";
import { BinControlPanel } from "@/components/bins/bin-control-panel";
import { BinSwitcher } from "@/components/bins/bin-switcher";
import { FocusBinPanel } from "@/components/dashboard/focus-bin-panel";
import { OverviewAlert } from "@/components/dashboard/overview-alert";
import { OverviewMetrics } from "@/components/dashboard/overview-metrics";
import { RecentActivityPanel } from "@/components/dashboard/recent-activity-panel";
import { RecentNotificationsPanel } from "@/components/dashboard/recent-notifications-panel";
import { PageHeader } from "@/components/ui/page-header";
import { PageLoading } from "@/components/ui/page-loading";
import { useNow } from "@/hooks/use-now";
import { formatRelativeTime } from "@/lib/format";
import { useBins } from "@/providers/bin-provider";

/** หน้าภาพรวม: สถานะรวม ตัวเลขสรุป ถังที่เลือก แผงอัปเดต และรายการล่าสุด */
export function OverviewView() {
  const {
    ready,
    counts,
    selectedBin,
    lastUpdatedAt,
    activities,
    notifications,
  } = useBins();
  const now = useNow(30_000);

  if (!ready || !selectedBin) {
    return <PageLoading variant="overview" />;
  }

  return (
    <div className="space-y-5 lg:space-y-6">
      <PageHeader
        eyebrow="Overview"
        title="ภาพรวมถังขยะวันนี้"
        description="สถานะล่าสุดของถังขยะในโรงเรียนสวนวิทยา เปิดดูได้ทุกคน และหัวหน้าห้องสามารถอัปเดตสถานะได้ทันทีจากหน้านี้"
        actions={
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7ED] px-3 py-2 text-[12px] font-medium text-[#166534] ring-1 ring-inset ring-[#C7E8D0] lg:hidden">
              <FlaskConical aria-hidden="true" className="h-3.5 w-3.5" />
              โหมดสาธิต · ข้อมูลจำลอง
            </span>
            {lastUpdatedAt ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E1E8E2] bg-white px-3.5 py-2 text-[12.5px] text-slate-500">
                <RefreshCw
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#3B6B55]"
                />
                <span className="font-medium text-[#3F6654]">อัปเดตล่าสุด</span>
                {formatRelativeTime(lastUpdatedAt, now)}
              </span>
            ) : null}
          </>
        }
      />

      <OverviewAlert now={now} />

      <OverviewMetrics counts={counts} />

      <BinSwitcher />

      <div className="grid gap-5 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-7">
          <FocusBinPanel now={now} />
        </div>
        <div className="min-w-0 xl:col-span-5">
          <BinControlPanel />
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-7">
          <RecentActivityPanel activities={activities} />
        </div>
        <div className="min-w-0 xl:col-span-5">
          <RecentNotificationsPanel notifications={notifications} now={now} />
        </div>
      </div>
    </div>
  );
}
