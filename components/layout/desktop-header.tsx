"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, CalendarDays, ChevronRight, FlaskConical } from "lucide-react";
import { useNow } from "@/hooks/use-now";
import { formatThaiLongDate } from "@/lib/format";
import {
  ACTOR_INITIALS,
  ACTOR_NAME,
  ACTOR_ROLE,
} from "@/lib/mock-data";
import { getNavItem } from "@/lib/navigation";
import { useBins } from "@/providers/bin-provider";

/** Header สำหรับ Desktop: breadcrumb, วันที่, สถานะโหมดสาธิต, การแจ้งเตือน และข้อมูลผู้ใช้ */
export function DesktopHeader() {
  const pathname = usePathname();
  const activeItem = getNavItem(pathname);
  const { counts } = useBins();
  const now = useNow(60_000);

  return (
    <header className="sticky top-0 z-30 hidden border-b border-[#E4EAE5] bg-[#F8FAFC] lg:block">
      <div className="mx-auto flex h-[72px] w-full max-w-[1400px] items-center justify-between gap-4 px-8 xl:px-10">
        <nav aria-label="เส้นทางนำทาง" className="flex min-w-0 items-center gap-2 text-[13px]">
          <span className="hidden text-slate-400 xl:inline">Smart Trash Bin</span>
          <ChevronRight
            aria-hidden="true"
            className="hidden h-3.5 w-3.5 text-slate-300 xl:block"
          />
          <span aria-current="page" className="truncate font-medium text-[#132A22]">
            {activeItem.label}
          </span>
          <span className="ml-2 hidden font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-slate-400 2xl:inline">
            {activeItem.english}
          </span>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <span
            suppressHydrationWarning
            className="hidden items-center gap-2 rounded-full border border-[#E1E8E2] bg-white px-3.5 py-2 text-[12.5px] text-slate-500 xl:inline-flex"
          >
            <CalendarDays aria-hidden="true" className="h-4 w-4 text-[#3B6B55]" />
            {formatThaiLongDate(now)}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7ED] px-3 py-2 text-[12px] font-medium text-[#166534] ring-1 ring-inset ring-[#C7E8D0]">
            <FlaskConical aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">โหมดสาธิต</span>
            <span className="sm:hidden">เดโม</span>
          </span>

          <Link
            href="/notifications"
            aria-label={
              counts.unread > 0
                ? `การแจ้งเตือน มีรายการยังไม่อ่าน ${counts.unread} รายการ`
                : "การแจ้งเตือน"
            }
            className="relative grid h-11 w-11 place-items-center rounded-xl border border-[#E1E8E2] bg-white text-slate-600 transition-colors hover:border-[#C6D4CB] hover:bg-[#F5F8F5] hover:text-[#0F2E23]"
          >
            <Bell aria-hidden="true" className="h-[18px] w-[18px]" />
            {counts.unread > 0 ? (
              <span
                aria-hidden="true"
                className="absolute -right-1 -top-1 grid h-[19px] min-w-[19px] place-items-center rounded-full bg-[#EF4444] px-1 text-[10px] font-semibold leading-none text-white ring-2 ring-[#F8FAFC]"
              >
                {counts.unread > 9 ? "9+" : counts.unread}
              </span>
            ) : null}
          </Link>

          <div className="ml-1 flex items-center gap-2.5 border-l border-[#E1E8E2] pl-3.5">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#DDF3E4] text-[12px] font-semibold text-[#0F2E23] ring-1 ring-[#C6E7D0]"
            >
              {ACTOR_INITIALS}
            </span>
            <div className="hidden min-w-0 xl:block">
              <p className="truncate text-[13px] font-medium leading-tight text-[#132A22]">
                {ACTOR_NAME}
              </p>
              <p className="mt-1 truncate text-[11px] leading-none text-slate-400">
                {ACTOR_ROLE}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
