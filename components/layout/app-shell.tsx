import type { ReactNode } from "react";
import { DesktopHeader } from "@/components/layout/desktop-header";
import { MobileHeader } from "@/components/layout/mobile-header";
import { Sidebar } from "@/components/layout/sidebar";

/** โครงหลักของทุกหน้า: Sidebar (Desktop) + Header + พื้นที่เนื้อหาหลัก */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-[#F8FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#0F2E23] focus:px-4 focus:py-2.5 focus:text-[14px] focus:font-medium focus:text-white"
      >
        ข้ามไปยังเนื้อหาหลัก
      </a>

      <Sidebar />

      <div className="flex min-h-dvh min-w-0 flex-col lg:pl-[272px]">
        <MobileHeader />
        <DesktopHeader />
        <main
          id="main-content"
          className="mx-auto w-full max-w-[1400px] flex-1 px-4 pb-20 pt-6 sm:px-6 lg:px-8 lg:pb-16 lg:pt-8 xl:px-10"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
