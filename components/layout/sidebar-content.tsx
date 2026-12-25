"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { RefObject } from "react";
import { FlaskConical, RotateCcw, X } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { cn } from "@/lib/cn";
import {
  ACTOR_INITIALS,
  ACTOR_NAME,
  ACTOR_ROLE,
  DEMO_CLASS_NAME,
  DEMO_SCHOOL_SHORT_NAME,
} from "@/lib/mock-data";
import { getNavItem, NAV_ITEMS } from "@/lib/navigation";
import { useBins } from "@/providers/bin-provider";

interface SidebarContentProps {
  onNavigate?: () => void;
  onClose?: () => void;
  closeButtonRef?: RefObject<HTMLButtonElement | null>;
}

/** เนื้อหาของ Sidebar ใช้ร่วมกันทั้ง Desktop และ Mobile Drawer */
export function SidebarContent({
  onNavigate,
  onClose,
  closeButtonRef,
}: SidebarContentProps) {
  const pathname = usePathname();
  const activeItem = getNavItem(pathname);
  const { counts, resetDemo } = useBins();

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-6 pt-6">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/"
          onClick={onNavigate}
          aria-label="Smart Trash Bin — กลับไปหน้าภาพรวม"
          className="flex min-w-0 items-center gap-3 rounded-2xl focus-visible:outline-[#86EFAC]"
        >
          <BrandMark boxClassName="h-10 w-10" />
          <span className="min-w-0">
            <span className="block truncate text-[16.5px] font-semibold leading-tight tracking-[-0.01em] text-white">
              Smart Trash Bin
            </span>
            <span className="mt-1 block truncate text-[11.5px] leading-none text-white/45">
              {DEMO_SCHOOL_SHORT_NAME} · {DEMO_CLASS_NAME}
            </span>
          </span>
        </Link>
        {onClose ? (
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="ปิดเมนูนำทาง"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[0.07] text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-[#86EFAC]"
          >
            <X className="h-[18px] w-[18px]" />
          </button>
        ) : null}
      </div>

      <nav aria-label="เมนูหลัก" className="mt-9">
        <p className="px-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white/35">
          เมนูหลัก
        </p>
        <ul className="mt-3 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem.id === item.id;

            let badge: { text: string; srText: string; className: string } | null =
              null;
            if (item.id === "status" && counts.full > 0) {
              badge = {
                text: String(counts.full),
                srText: `ถังขยะเต็ม ${counts.full} ถัง`,
                className: "bg-[#EF4444] text-white",
              };
            } else if (item.id === "notifications" && counts.unread > 0) {
              badge = {
                text: String(counts.unread),
                srText: `ยังไม่อ่าน ${counts.unread} รายการ`,
                className: "bg-[#FDE68A] text-[#713F12]",
              };
            }

            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group flex min-h-[48px] items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[14.5px] transition-colors duration-150 focus-visible:outline-[#86EFAC]",
                    isActive
                      ? "bg-[#F4F8F2] font-semibold text-[#0F2E23] shadow-[0_14px_28px_-18px_rgba(0,0,0,0.65)]"
                      : "font-medium text-[#D5E3DA]/70 hover:bg-white/[0.06] hover:text-white",
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={isActive ? 2.2 : 1.9}
                    className={cn(
                      "h-[19px] w-[19px] shrink-0 transition-colors",
                      isActive
                        ? "text-[#15803D]"
                        : "text-white/50 group-hover:text-white/85",
                    )}
                  />
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {badge ? (
                    <span
                      aria-label={badge.srText}
                      className={cn(
                        "grid h-[22px] min-w-[22px] shrink-0 place-items-center rounded-full px-1.5 text-[11px] font-semibold leading-none",
                        badge.className,
                      )}
                    >
                      <span aria-hidden="true">{badge.text}</span>
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto space-y-4 pt-10">
        <section
          aria-label="ข้อมูลโหมดสาธิต"
          className="rounded-2xl border border-white/10 bg-white/[0.055] p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#DDF3E4]">
              <FlaskConical aria-hidden="true" className="h-4 w-4" />
              โหมดสาธิต
            </span>
            <span className="font-mono text-[9.5px] font-medium tracking-[0.16em] text-white/40">
              DEMO MODE
            </span>
          </div>
          <p className="mt-2 text-[12px] leading-[1.6] text-white/55">
            ข้อมูลทั้งหมดเป็นการจำลองเพื่อทดลองใช้งาน ไม่ได้เชื่อมต่อเซนเซอร์หรืออุปกรณ์จริง
          </p>
          <button
            type="button"
            onClick={resetDemo}
            className="mt-3 inline-flex min-h-8 items-center gap-1.5 rounded-lg text-[12px] font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-[#86EFAC]"
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            รีเซ็ตข้อมูลจำลอง
          </button>
        </section>

        <div className="flex items-center gap-3 border-t border-white/10 pt-4">
          <span
            aria-hidden="true"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#DDF3E4] text-[13px] font-semibold text-[#0F2E23]"
          >
            {ACTOR_INITIALS}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-medium leading-tight text-white">
              {ACTOR_NAME}
            </p>
            <p className="mt-1 truncate text-[11.5px] leading-none text-white/45">
              {ACTOR_ROLE}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
