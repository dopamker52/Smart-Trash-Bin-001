import { SidebarContent } from "@/components/layout/sidebar-content";

/** Sidebar สำหรับหน้าจอ Desktop (lg ขึ้นไป) */
export function Sidebar() {
  return (
    <aside
      aria-label="แถบนำทางด้านข้าง"
      className="fixed inset-y-0 left-0 z-40 hidden w-[272px] flex-col bg-[#0F2E23] lg:flex"
    >
      <SidebarContent />
    </aside>
  );
}
