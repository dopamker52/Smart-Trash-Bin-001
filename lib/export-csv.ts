import { formatThaiDate, formatThaiTime } from "@/lib/format";
import { activityTitle, STATUS_THEME } from "@/lib/status";
import type { Activity } from "@/lib/types";

function escapeCsvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

/** สร้างไฟล์ CSV ของประวัติ (ฝั่งเบราว์เซอร์) และสั่งดาวน์โหลด */
export function downloadActivitiesCsv(activities: Activity[]): void {
  const header = [
    "วันที่",
    "เวลา",
    "รายการ",
    "ถังขยะ",
    "สถานะก่อนหน้า",
    "สถานะหลัง",
    "ผู้ดำเนินการ",
  ];

  const rows = activities.map((activity) => [
    formatThaiDate(activity.timestamp),
    formatThaiTime(activity.timestamp),
    activityTitle(activity),
    activity.binName,
    STATUS_THEME[activity.fromStatus].label,
    STATUS_THEME[activity.toStatus].label,
    activity.actor,
  ]);

  const csv = `\uFEFF${[header, ...rows]
    .map((row) => row.map(escapeCsvCell).join(","))
    .join("\r\n")}`;

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "smart-trash-bin-activity-history.csv";
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}
