import type { Metadata } from "next";
import { StatusView } from "@/components/bins/status-view";

export const metadata: Metadata = {
  title: "สถานะถังขยะ",
  description:
    "ตรวจสอบสถานะถังขยะทุกจุดในโรงเรียน และอัปเดตสถานะสำหรับหัวหน้าห้อง (โหมดสาธิต)",
};

export default function StatusPage() {
  return <StatusView />;
}
