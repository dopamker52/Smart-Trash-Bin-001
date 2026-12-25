import Link from "next/link";
import { ArrowUpRight, Bell } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { NOTIFICATION_META } from "@/components/notifications/notification-meta";
import { cn } from "@/lib/cn";
import { formatRelativeTime } from "@/lib/format";
import type { AppNotification } from "@/lib/types";

interface RecentNotificationsPanelProps {
  notifications: AppNotification[];
  now: number;
}

/** สรุปการแจ้งเตือนล่าสุด 4 รายการบนหน้าภาพรวม */
export function RecentNotificationsPanel({
  notifications,
  now,
}: RecentNotificationsPanelProps) {
  const recent = notifications.slice(0, 4);

  return (
    <section
      aria-labelledby="recent-notifications-title"
      className="flex h-full flex-col rounded-[28px] border border-[#E2E9E3] bg-white shadow-[0_1px_2px_rgba(15,46,35,0.04),0_18px_40px_-32px_rgba(15,46,35,0.18)]"
    >
      <header className="flex items-center justify-between gap-3 px-5 pb-1 pt-5 sm:px-6 sm:pt-6">
        <div className="min-w-0">
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#15803D]">
            Notifications
          </p>
          <h2
            id="recent-notifications-title"
            className="mt-1.5 text-[18px] font-semibold leading-tight tracking-[-0.015em] text-[#0F2E23]"
          >
            การแจ้งเตือนล่าสุด
          </h2>
        </div>
        <Link
          href="/notifications"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-3 text-[12.5px] font-medium text-[#3F6654] transition-colors hover:bg-[#F1F5F2] hover:text-[#0F2E23]"
        >
          ดูทั้งหมด
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </header>

      {recent.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="ไม่มีการแจ้งเตือน"
          description="เมื่อสถานะถังขยะเปลี่ยน การแจ้งเตือนใหม่จะแสดงที่นี่"
        />
      ) : (
        <ul className="mt-2 divide-y divide-[#EEF2EF] px-5 pb-2 sm:px-6">
          {recent.map((item) => {
            const meta = NOTIFICATION_META[item.kind];
            const Icon = meta.icon;
            return (
              <li key={item.id} className="flex items-start gap-3.5 py-3.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl",
                    meta.iconWrap,
                  )}
                >
                  <Icon className="h-[17px] w-[17px]" strokeWidth={2} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p
                      className={cn(
                        "text-[13.5px] leading-snug text-[#132A22]",
                        item.read ? "font-medium" : "font-semibold",
                      )}
                    >
                      {item.title}
                    </p>
                    {!item.read ? (
                      <span className="mt-1.5 shrink-0">
                        <span
                          aria-hidden="true"
                          className="unread-dot block h-2 w-2 rounded-full bg-[#16A34A]"
                        />
                        <span className="sr-only">ยังไม่อ่าน</span>
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.55] text-slate-500">
                    {item.message}
                  </p>
                  <p className="mt-1.5 text-[11.5px] leading-none text-slate-400">
                    {formatRelativeTime(item.timestamp, now)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
