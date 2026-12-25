"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Bell, Menu } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { SidebarContent } from "@/components/layout/sidebar-content";
import { ACTOR_INITIALS } from "@/lib/mock-data";
import { useBins } from "@/providers/bin-provider";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Header สำหรับมือถือ + ปุ่มเปิด Mobile Navigation แบบ Drawer */
export function MobileHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { counts } = useBins();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  // ปิด Drawer อัตโนมัติเมื่อเปลี่ยนหน้า
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // ล็อกการเลื่อนพื้นหลัง + จัดการ Keyboard (Escape, Tab trap) ขณะเปิด Drawer
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeMenu]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#E4EAE5] bg-[#F8FAFC] lg:hidden">
        <div className="flex h-16 items-center justify-between gap-2 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="เปิดเมนูนำทาง"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#DCE4DE] bg-white text-[#0F2E23] transition-colors hover:bg-[#F3F7F3] active:bg-[#EAF1EB]"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
            <Link
              href="/"
              aria-label="Smart Trash Bin — หน้าภาพรวม"
              className="flex min-w-0 items-center gap-2.5 rounded-xl"
            >
              <BrandMark boxClassName="h-9 w-9" />
              <span className="truncate text-[15.5px] font-semibold tracking-[-0.015em] text-[#0F2E23]">
                Smart Trash Bin
              </span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <Link
              href="/notifications"
              aria-label={
                counts.unread > 0
                  ? `การแจ้งเตือน มีรายการยังไม่อ่าน ${counts.unread} รายการ`
                  : "การแจ้งเตือน"
              }
              className="relative grid h-11 w-11 place-items-center rounded-xl text-slate-600 transition-colors hover:bg-white hover:text-[#0F2E23]"
            >
              <Bell aria-hidden="true" className="h-[19px] w-[19px]" />
              {counts.unread > 0 ? (
                <span
                  aria-hidden="true"
                  className="absolute right-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#EF4444] px-1 text-[10px] font-semibold leading-none text-white ring-2 ring-[#F8FAFC]"
                >
                  {counts.unread > 9 ? "9+" : counts.unread}
                </span>
              ) : null}
            </Link>
            <span
              aria-hidden="true"
              className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-[#DDF3E4] text-[12px] font-semibold text-[#0F2E23] ring-1 ring-[#C6E7D0]"
            >
              {ACTOR_INITIALS}
            </span>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            aria-hidden="true"
            onClick={closeMenu}
            className="overlay-enter absolute inset-0 bg-[#06130E]/60"
          />
          <div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="เมนูนำทาง"
            className="drawer-enter absolute inset-y-0 left-0 flex w-[304px] max-w-[86vw] flex-col bg-[#0F2E23] shadow-[24px_0_60px_-20px_rgba(0,0,0,0.55)]"
          >
            <SidebarContent
              onNavigate={closeMenu}
              onClose={closeMenu}
              closeButtonRef={closeButtonRef}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
