import {
  Bell,
  History,
  LayoutDashboard,
  Trash2,
  type LucideIcon,
} from "lucide-react";

export type NavId = "overview" | "status" | "notifications" | "history";

export interface NavItem {
  id: NavId;
  href: string;
  label: string;
  english: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: "overview",
    href: "/",
    label: "ภาพรวม",
    english: "Overview",
    icon: LayoutDashboard,
  },
  {
    id: "status",
    href: "/status",
    label: "สถานะถังขยะ",
    english: "Trash Status",
    icon: Trash2,
  },
  {
    id: "notifications",
    href: "/notifications",
    label: "การแจ้งเตือน",
    english: "Notifications",
    icon: Bell,
  },
  {
    id: "history",
    href: "/history",
    label: "ประวัติการใช้งาน",
    english: "Activity History",
    icon: History,
  },
];

export function getNavItem(pathname: string): NavItem {
  if (pathname === "/") return NAV_ITEMS[0];
  return (
    NAV_ITEMS.find(
      (item) => item.href !== "/" && pathname.startsWith(item.href),
    ) ?? NAV_ITEMS[0]
  );
}
