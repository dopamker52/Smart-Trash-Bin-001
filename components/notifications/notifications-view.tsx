"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  FlaskConical,
  MapPin,
} from "lucide-react";
import {
  NOTIFICATION_KINDS,
  NOTIFICATION_META,
} from "@/components/notifications/notification-meta";
import { Button, buttonClassName } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { PageLoading } from "@/components/ui/page-loading";
import { useNow } from "@/hooks/use-now";
import { cn } from "@/lib/cn";
import { formatRelativeTime, formatThaiTime } from "@/lib/format";
import type { AppNotification, NotificationKind } from "@/lib/types";
import { useBins } from "@/providers/bin-provider";
import { useToast } from "@/providers/toast-provider";

type FilterValue = "all" | "unread";

/** ศูนย์การแจ้งเตือน: ตัวกรอง อ่านแล้ว/ยังไม่อ่าน และสรุปตามประเภท */
export function NotificationsView() {
  const {
    ready,
    notifications,
    counts,
    markNotificationRead,
    markAllNotificationsRead,
  } = useBins();
  const { toast } = useToast();
  const now = useNow(30_000);
  const [filter, setFilter] = useState<FilterValue>("all");

  const kindCounts = useMemo(() => {
    const initial: Record<NotificationKind, number> = {
      full: 0,
      almost_full: 0,
      collected: 0,
      available: 0,
    };
    for (const item of notifications) {
      initial[item.kind] += 1;
    }
    return initial;
  }, [notifications]);

  if (!ready) {
    return <PageLoading variant="list" />;
  }

  const filtered =
    filter === "unread"
      ? notifications.filter((item) => !item.read)
      : notifications;

  const handleMarkAll = () => {
    if (counts.unread === 0) return;
    const unreadCount = counts.unread;
    markAllNotificationsRead();
    toast({
      variant: "success",
      title: "อ่านการแจ้งเตือนทั้งหมดแล้ว",
      description: `ทำเครื่องหมายว่าอ่านแล้ว ${unreadCount} รายการ`,
    });
  };

  return (
    <div className="space-y-5 lg:space-y-6">
      <PageHeader
        eyebrow="Notifications"
        title="การแจ้งเตือน"
        description="รวมเหตุการณ์สำคัญของถังขยะในโรงเรียน ตั้งแต่การแจ้งว่าถังเต็ม ใกล้เต็ม ไปจนถึงการเก็บขยะเรียบร้อย"
        actions={
          <Button
            variant="secondary"
            onClick={handleMarkAll}
            disabled={counts.unread === 0}
          >
            <CheckCheck aria-hidden="true" className="h-4 w-4" />
            อ่านทั้งหมดแล้ว
          </Button>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="ตัวกรองการแจ้งเตือน"
              className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#E1E8E2] bg-white p-1.5"
            >
              <FilterButton
                active={filter === "all"}
                label="ทั้งหมด"
                count={notifications.length}
                onClick={() => setFilter("all")}
              />
              <FilterButton
                active={filter === "unread"}
                label="ยังไม่อ่าน"
                count={counts.unread}
                onClick={() => setFilter("unread")}
              />
            </div>
            <p className="text-[12.5px] text-slate-400">
              {counts.unread > 0
                ? `ยังไม่อ่าน ${counts.unread} จาก ${notifications.length} รายการ`
                : "อ่านครบทุกการแจ้งเตือนแล้ว"}
            </p>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-[#E2E9E3] bg-white shadow-[0_1px_2px_rgba(15,46,35,0.04),0_18px_40px_-32px_rgba(15,46,35,0.18)]">
            {filtered.length === 0 ? (
              filter === "unread" && notifications.length > 0 ? (
                <EmptyState
                  icon={CheckCheck}
                  title="อ่านครบทุกแล้ว"
                  description="ไม่มีการแจ้งเตือนที่ยังไม่อ่านในขณะนี้ คุณสามารถกลับไปดูรายการทั้งหมดได้"
                  action={
                    <Button variant="secondary" onClick={() => setFilter("all")}>
                      ดูการแจ้งเตือนทั้งหมด
                    </Button>
                  }
                />
              ) : (
                <EmptyState
                  icon={Bell}
                  title="ยังไม่มีการแจ้งเตือน"
                  description="เมื่อมีการเปลี่ยนสถานะถังขยะ รายการแจ้งเตือนใหม่จะปรากฏที่นี่โดยอัตโนมัติ"
                  action={
                    <Link
                      href="/status"
                      className={buttonClassName({ variant: "secondary" })}
                    >
                      ไปที่สถานะถังขยะ
                    </Link>
                  }
                />
              )
            ) : (
              <ul className="divide-y divide-[#EDF1EE]">
                {filtered.map((item) => (
                  <NotificationRow
                    key={item.id}
                    item={item}
                    now={now}
                    onMarkRead={markNotificationRead}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>

        <aside className="min-w-0 space-y-4" aria-label="ข้อมูลสรุปการแจ้งเตือน">
          <section className="rounded-[24px] border border-[#E2E9E3] bg-white p-5 shadow-[0_1px_2px_rgba(15,46,35,0.04)]">
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#0F2E23]">
              สรุปตามประเภท
            </h2>
            <p className="mt-1 text-[12px] text-slate-400">
              นับจากรายการทั้งหมดในโหมดสาธิต
            </p>
            <ul className="mt-4 space-y-3">
              {NOTIFICATION_KINDS.map((kind) => {
                const meta = NOTIFICATION_META[kind];
                const Icon = meta.icon;
                return (
                  <li
                    key={kind}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="inline-flex min-w-0 items-center gap-2.5 text-[13px] text-slate-600">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-[10px]",
                          meta.iconWrap,
                        )}
                      >
                        <Icon className="h-4 w-4" strokeWidth={2} />
                      </span>
                      <span className="truncate">{meta.label}</span>
                    </span>
                    <span className="font-mono text-[14px] font-medium text-[#132A22] tabular-nums">
                      {kindCounts[kind]}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rounded-[24px] border border-[#D6EADB] bg-[#F3FAF4] p-5">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#15803D] ring-1 ring-inset ring-[#D6EADB]"
              >
                <FlaskConical className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h2 className="text-[14px] font-semibold text-[#14532D]">
                  เกี่ยวกับการแจ้งเตือนนี้
                </h2>
                <p className="mt-1.5 text-[12.5px] leading-[1.65] text-[#4D7259]">
                  รายการทั้งหมดสร้างจากข้อมูลจำลองในโหมดสาธิต
                  เมื่อมีการอัปเดตสถานะ ระบบจะเพิ่มการแจ้งเตือนใหม่ที่ด้านบนสุดให้อัตโนมัติ
                  โดยไม่มีการส่งข้อมูลออกนอกเบราว์เซอร์
                </p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function FilterButton({
  active,
  label,
  count,
  onClick,
}: {
  active: boolean;
  label: string;
  count: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-[10px] px-3.5 text-[12.5px] font-medium transition-colors duration-150",
        active
          ? "bg-[#0F2E23] text-white"
          : "text-slate-600 hover:bg-[#F1F5F2] hover:text-[#132A22]",
      )}
    >
      {label}
      <span
        className={cn(
          "rounded-full px-1.5 py-0.5 font-mono text-[10.5px] leading-none tabular-nums",
          active ? "bg-white/15 text-white" : "bg-[#EEF2EF] text-slate-500",
        )}
      >
        {count}
      </span>
    </button>
  );
}

function NotificationRow({
  item,
  now,
  onMarkRead,
}: {
  item: AppNotification;
  now: number;
  onMarkRead: (id: string) => void;
}) {
  const meta = NOTIFICATION_META[item.kind];
  const Icon = meta.icon;

  return (
    <li
      className={cn(
        "relative flex items-start gap-3.5 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5",
        item.read ? "bg-white" : "bg-[#F8FBF9]",
      )}
    >
      {!item.read ? (
        <span
          aria-hidden="true"
          className="absolute inset-y-5 left-0 w-[3px] rounded-r-full bg-[#16A34A]"
        />
      ) : null}

      <span
        aria-hidden="true"
        className={cn(
          "grid h-11 w-11 shrink-0 place-items-center rounded-[14px]",
          meta.iconWrap,
        )}
      >
        <Icon className="h-5 w-5" strokeWidth={2} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5">
            <h3
              className={cn(
                "text-[14.5px] leading-snug text-[#132A22]",
                item.read ? "font-medium" : "font-semibold",
              )}
            >
              {item.title}
            </h3>
            {!item.read ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7ED] px-2 py-0.5 text-[10.5px] font-semibold leading-none text-[#166534]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#16A34A]"
                />
                ใหม่
              </span>
            ) : null}
          </div>
          <time
            dateTime={new Date(item.timestamp).toISOString()}
            className="shrink-0 text-[11.5px] leading-snug text-slate-400"
          >
            {formatRelativeTime(item.timestamp, now)}
            <span className="hidden sm:inline">
              {" "}
              · {formatThaiTime(item.timestamp)}
            </span>
          </time>
        </div>

        <p className="mt-1.5 text-[13px] leading-[1.65] text-slate-500">
          {item.message}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[11.5px] text-slate-400">
            <MapPin
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0"
            />
            <span className="truncate">{item.binName}</span>
          </span>

          {item.read ? (
            <span className="inline-flex items-center gap-1.5 text-[11.5px] text-slate-400">
              <CheckCheck aria-hidden="true" className="h-3.5 w-3.5" />
              อ่านแล้ว
            </span>
          ) : (
            <button
              type="button"
              onClick={() => onMarkRead(item.id)}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#DCE6DE] bg-white px-3 text-[12px] font-medium text-[#3F6654] transition-colors hover:border-[#B9D3C2] hover:bg-[#F5FAF6] active:bg-[#EDF6EF]"
            >
              <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.4} />
              อ่านแล้ว
            </button>
          )}
        </div>
      </div>
    </li>
  );
}
