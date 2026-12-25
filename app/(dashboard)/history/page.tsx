import type { Metadata } from "next";
import { HistoryView } from "@/components/history/history-view";

export const metadata: Metadata = {
  title: "ประวัติการใช้งาน",
  description:
    "ประวัติการเปลี่ยนสถานะถังขยะในโรงเรียน ย้อนหลังเรียงจากล่าสุด (โหมดสาธิต)",
};

export default function HistoryPage() {
  return <HistoryView />;
}
