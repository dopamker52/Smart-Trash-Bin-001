"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CheckCheck,
  Download,
  History,
  Inbox,
} from "lucide-react";
import { StatusBadge } from "@/components/bins/status-badge";
import { Button, buttonClassName } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { PageLoading } from "@/components/ui/page-loading";
import { useNow } from "@/hooks/use-now";
import { getActivityVisual } from "@/lib/activity-meta";
import { cn } from "@/lib/cn";
import { downloadActivitiesCsv } from "@/lib/export-csv";
import {
  dayKey,
  formatDayLabel,
  formatThaiTime,
} from "@/lib/format";
import { activityTitle, STATUS_THEME } from "@/lib/status";
import type { Activity } from "@/lib/types";
import { useBins } from "@/providers/bin-provider";
import { useToast } from "@/providers/toast-provider";

type HistoryFilter = "all" | "status" | "collected";

const FILTERS: Array<{ value: HistoryFilter; label: string }> = [
  { value: "all", label: "ทั้งหมด" },
  { value: "status", label: "แจ้งสถานะ" },
  { value: "collected", label: "เก็บขยะเรียบร้อย" },
];

interface ActivityGroup {
  key: string;
  label: string;
  items: Activity[];
}

function matchesFilter(activity: Activity, filter: HistoryFilter): boolean {
  if (filter === "all") return true;
  return activity.kind === filter;
}

/** หน้าประวัติการใช้งาน: ตัวกรองประวัติ แบ่งกลุ่มตามวัน และส่งออก CSV */
export function HistoryView() {
  const { ready, activities } = useBins();
  const { toast } = useToast();
  const now = useNow(30_000);
  const [filter, setFilter] = useState<HistoryFilter>("all");

  const counts: Record<HistoryFilter, number> = {
    all: activities.length,
    status: activities.filter((item) => item.kind === "status").length,
    collected: activities.filter((item) => item.kind === "collected").length,
  };

  const filtered = activities.filter((item) =>
    matchesFilter(item, filter),
  );

  const groups: ActivityGroup[] = [];
  for (const activity of filtered) {
    const key = dayKey(activity.timestamp);
    const lastGroup = groups[groups.length - 1];
    if (lastGroup && lastGroup.key === key) {
      lastGroup.items.push(activity);
    } else {
      groups.push({
        key,
        label: formatDayLabel(activity.timestamp, now),
        items: [activity],
      });
    }
  }

  if (!ready) {
    return <PageLoading variant="list" />;
  }

  const handleExport = () => {
    if (filtered.length === 0) return;
    downloadActivitiesCsv(filtered);
    toast({
      variant: "success",
      title: "ส่งออกประวัติเรียบร้อยแล้ว",
      description: `ดาวน์โหลด ${filtered.length} รายการเป็นไฟล์ CSV แล้ว`,
    });
  };

  return (
    <div className="space-y-5 lg:space-y-6">
      <PageHeader
        eyebrow="Activity History"
        title="ประวัติการใช้งาน"
        description="ตามติดทุกการเปลี่ยนแปลงของถังขยะ ตั้งแต่การแจ้งสถานะจนถึงการเก็บขยะเรียบร้อย ข้อมูลในโหมดสาธิตจะถูกเก็บไว้ในเบราว์เซอร์นี้"
        actions={
          <Button
            variant="secondary"
            onClick={handleExport}
            disabled={filtered.length === 0}
          >
            <Download aria-hidden="true" className="h-4 w-4" />
            ส่งออก CSV
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="ตัวกรองประวัติการใช้งาน"
          className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-2xl border border-[#E1E8E2] bg-white p-1.5"
        >
          {FILTERS.map((item) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                aria-pressed={active}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-[10px] px-3.5 text-[12.5px] font-medium transition-colors duration-150",
                  active
                    ? "bg-[#0F2E23] text-white"
                    : "text-slate-600 hover:bg-[#F1F5F2] hover:text-[#132A22]",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[10.5px] leading-none tabular-nums",
                    active
                      ? "bg-white/15 text-white"
                      : "bg-[#EEF2EF] text-slate-500",
                  )}
                >
                  {counts[item.value]}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-[12.5px] text-slate-400" aria-live="polite">
          แสดง {filtered.length} จาก {activities.length} รายการ · เรียงจากล่าสุด
        </p>
      </div>

      <div className="overflow-hidden rounded-[28px] border border-[#E2E9E3] bg-white shadow-[0_1px_2px_rgba(15,46,35,0.04),0_18px_40px_-32px_rgba(15,46,35,0.18)]">
        {groups.length === 0 ? (
          activities.length === 0 ? (
            <EmptyState
              icon={History}
              title="ยังไม่มีประวัติการใช้งาน"
              description="เมื่อมีการเปลี่ยนสถานะถังขยะ รายการประวัติจะปรากฏที่นี่ทันที"
              action={
                <Link
                  href="/status"
                  className={buttonClassName({ variant: "secondary" })}
                >
                  ไปที่สถานะถังขยะ
                </Link>
              }
            />
          ) : (
            <EmptyState
              icon={Inbox}
              title="ไม่พบประวัติในหมวดนี้"
              description="ลองเลือกตัวกรองอื่น หรือกลับไปดูประวัติทั้งหมดเพื่อดูรายการล่าสุด"
              action={
                <Button variant="secondary" onClick={() => setFilter("all")}>
                  ดูประวัติทั้งหมด
                </Button>
              }
            />
          )
        ) : (
          groups.map((group) => (
            <section key={group.key} aria-label={`ประวัติ ${group.label}`}>
              <header className="flex items-center justify-between gap-3 border-b border-[#EDF1EE] bg-[#FAFCFA] px-5 py-3 sm:px-6">
                <h2 className="text-[13px] font-semibold text-[#3F5B4C]">
                  {group.label}
                </h2>
                <span className="shrink-0 text-[11.5px] text-slate-400">
                  {group.items.length} รายการ
                </span>
              </header>
              <ol className="px-4 sm:px-6">
                {group.items.map((activity, index) => (
                  <HistoryRow
                    key={activity.id}
                    activity={activity}
                    isLast={index === group.items.length - 1}
                  />
                ))}
              </ol>
            </section>
          ))
        )}
      </div>
    </div>
  );
}

function HistoryRow({
  activity,
  isLast,
}: {
  activity: Activity;
  isLast: boolean;
}) {
  const visual = getActivityVisual(activity);
  const Icon = visual.icon;
  const fromTheme = STATUS_THEME[activity.fromStatus];
  const toTheme = STATUS_THEME[activity.toStatus];

  return (
    <li
      className={cn(
        "grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 py-4 sm:grid-cols-[72px_auto_minmax(0,1fr)] sm:gap-x-4",
        !isLast && "border-b border-[#EEF2EF]",
      )}
    >
      <time
        dateTime={new Date(activity.timestamp).toISOString()}
        className="col-start-2 row-start-1 whitespace-nowrap text-[11.5px] leading-8 text-slate-400 sm:col-start-1 sm:row-start-1 sm:pt-0.5 sm:text-[12px] sm:leading-6 sm:text-slate-500"
      >
        {formatThaiTime(activity.timestamp)}
      </time>

      <span
        aria-hidden="true"
        className={cn(
          "col-start-1 row-start-1 row-span-2 grid h-8 w-8 place-items-center rounded-xl sm:col-start-2 sm:row-span-1",
          visual.wrap,
        )}
      >
        <Icon className="h-4 w-4" strokeWidth={2.1} />
      </span>

      <div className="col-start-2 row-start-2 min-w-0 sm:col-start-3 sm:row-start-1">
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
          <h3 className="text-[14px] font-semibold leading-snug tracking-[-0.005em] text-[#132A22] sm:text-[14.5px]">
            {activityTitle(activity)}
          </h3>
          <StatusBadge status={activity.toStatus} />
        </div>

        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] leading-snug text-slate-500">
          <span className="font-medium text-slate-600">{activity.binName}</span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>โดย {activity.actor}</span>
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11.5px]">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2 py-1 leading-none",
              fromTheme.badge,
            )}
          >
            <span
              aria-hidden="true"
              className={cn("h-1.5 w-1.5 rounded-full", fromTheme.dot)}
            />
            {fromTheme.label}
          </span>
          <ArrowRight
            aria-hidden="true"
            className="h-3.5 w-3.5 text-slate-300"
          />
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2 py-1 leading-none",
              toTheme.badge,
            )}
          >
            <span
              aria-hidden="true"
              className={cn("h-1.5 w-1.5 rounded-full", toTheme.dot)}
            />
            {toTheme.label}
          </span>
          {activity.kind === "collected" ? (
            <span className="inline-flex items-center gap-1 text-[11.5px] text-slate-400">
              <CheckCheck aria-hidden="true" className="h-3.5 w-3.5" />
              เก็บขยะแล้ว
            </span>
          ) : null}
        </div>
      </div>
    </li>
  );
}
