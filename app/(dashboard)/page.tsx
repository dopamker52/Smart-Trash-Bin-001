import type { Metadata } from "next";
import { OverviewView } from "@/components/dashboard/overview-view";

export const metadata: Metadata = {
  title: "ภาพรวม",
  description:
    "ภาพรวมสถานะถังขยะในโรงเรียน จำนวนถังทั้งหมด ถังที่พร้อมใช้งาน และถังที่เต็ม (โหมดสาธิต)",
};

export default function OverviewPage() {
  return <OverviewView />;
}
