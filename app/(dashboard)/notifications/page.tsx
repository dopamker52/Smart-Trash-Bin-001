import type { Metadata } from "next";
import { NotificationsView } from "@/components/notifications/notifications-view";

export const metadata: Metadata = {
  title: "การแจ้งเตือน",
  description:
    "ศูนย์การแจ้งเตือนถังขยะในโรงเรียน ทั้งถังเต็ม ถังใกล้เต็ม และการเก็บขยะเรียบร้อย (โหมดสาธิต)",
};

export default function NotificationsPage() {
  return <NotificationsView />;
}
