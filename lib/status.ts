import type {
  Activity,
  AppNotification,
  BinAction,
  BinCounts,
  BinStatus,
  NotificationKind,
  OverallLevel,
  TrashBin,
} from "@/lib/types";

export interface StatusTheme {
  label: string;
  englishLabel: string;
  message: string;
  actionLabel: string;
  accent: string;
  accentDark: string;
  soft: string;
  backdrop: string;
  border: string;
  text: string;
  badge: string;
  dot: string;
  bar: string;
  buttonIdle: string;
  buttonActive: string;
  iconWrap: string;
}

export const STATUS_THEME: Record<BinStatus, StatusTheme> = {
  available: {
    label: "พร้อมใช้งาน",
    englishLabel: "Available",
    message: "ถังขยะยังใช้งานได้",
    actionLabel: "ถังขยะปกติ",
    accent: "#16A34A",
    accentDark: "#0F7A37",
    soft: "#F1F8F2",
    backdrop: "#E4F3E7",
    border: "#BCE5C6",
    text: "#166534",
    badge: "bg-[#EAF7ED] text-[#166534] ring-1 ring-inset ring-[#BFE5C8]",
    dot: "bg-[#16A34A]",
    bar: "bg-[#16A34A]",
    buttonIdle:
      "border-[#CFE7D5] bg-[#F7FCF8] hover:border-[#8FCBA0] hover:bg-[#EFF9F1]",
    buttonActive:
      "border-[#16A34A] bg-[#E7F6EA] shadow-[0_8px_18px_-14px_rgba(22,163,74,0.7)] ring-1 ring-[#16A34A]/25",
    iconWrap: "bg-[#EAF7ED] text-[#15803D]",
  },
  almost_full: {
    label: "ใกล้เต็ม",
    englishLabel: "Almost Full",
    message: "ถังขยะใกล้เต็ม",
    actionLabel: "ถังขยะใกล้เต็ม",
    accent: "#EAB308",
    accentDark: "#A16207",
    soft: "#FEF9E8",
    backdrop: "#FAF0CC",
    border: "#F0DC96",
    text: "#854D0E",
    badge: "bg-[#FEF7E0] text-[#854D0E] ring-1 ring-inset ring-[#F2DC97]",
    dot: "bg-[#EAB308]",
    bar: "bg-[#EAB308]",
    buttonIdle:
      "border-[#EFDFAC] bg-[#FEFBEF] hover:border-[#E0C368] hover:bg-[#FEF7E0]",
    buttonActive:
      "border-[#EAB308] bg-[#FEF4D2] shadow-[0_8px_18px_-14px_rgba(234,179,8,0.8)] ring-1 ring-[#EAB308]/30",
    iconWrap: "bg-[#FEF7E0] text-[#A16207]",
  },
  full: {
    label: "เต็ม",
    englishLabel: "Full",
    message: "ถังขยะเต็ม กรุณาเก็บขยะ",
    actionLabel: "แจ้งว่าถังขยะเต็ม",
    accent: "#EF4444",
    accentDark: "#B91C1C",
    soft: "#FEF3F2",
    backdrop: "#FBE3E1",
    border: "#F4C4C0",
    text: "#991B1B",
    badge: "bg-[#FDECEC] text-[#991B1B] ring-1 ring-inset ring-[#F4C4C0]",
    dot: "bg-[#EF4444]",
    bar: "bg-[#EF4444]",
    buttonIdle:
      "border-[#F3CFCB] bg-[#FEF7F6] hover:border-[#E89C96] hover:bg-[#FDEEED]",
    buttonActive:
      "border-[#EF4444] bg-[#FDE7E6] shadow-[0_8px_18px_-14px_rgba(239,68,68,0.7)] ring-1 ring-[#EF4444]/25",
    iconWrap: "bg-[#FDECEC] text-[#B91C1C]",
  },
};

export const STATUS_ORDER: BinStatus[] = ["available", "almost_full", "full"];

/** เปอร์เซ็นต์ปริมาณขยะจำลองเมื่อเปลี่ยนสถานะ */
export const FILL_BY_ACTION: Record<BinAction, number> = {
  available: 20,
  almost_full: 75,
  full: 100,
  collected: 4,
};

export interface ActionCopy {
  activityTitle: string;
  notificationTitle: string;
  notificationKind: NotificationKind;
  toastTitle: string;
  toastDescription: (binName: string) => string;
  toastVariant: "success" | "warning" | "danger" | "info";
}

export const ACTION_COPY: Record<BinAction, ActionCopy> = {
  available: {
    activityTitle: "เปลี่ยนสถานะเป็นถังขยะปกติ",
    notificationTitle: "อัปเดตสถานะถังขยะ",
    notificationKind: "available",
    toastTitle: "เปลี่ยนสถานะเป็นถังขยะปกติแล้ว",
    toastDescription: (binName) => `${binName} กลับมาพร้อมใช้งานตามปกติ`,
    toastVariant: "success",
  },
  almost_full: {
    activityTitle: "แจ้งว่าถังขยะใกล้เต็ม",
    notificationTitle: "ถังขยะใกล้เต็ม",
    notificationKind: "almost_full",
    toastTitle: "แจ้งถังขยะใกล้เต็มแล้ว",
    toastDescription: (binName) =>
      `${binName} ถูกอัปเดตและเพิ่มในประวัติเรียบร้อย`,
    toastVariant: "warning",
  },
  full: {
    activityTitle: "แจ้งว่าถังขยะเต็ม",
    notificationTitle: "ถังขยะเต็มแล้ว",
    notificationKind: "full",
    toastTitle: "แจ้งถังขยะเต็มแล้ว",
    toastDescription: (binName) =>
      `${binName} ถูกอัปเดตและเพิ่มในประวัติเรียบร้อย`,
    toastVariant: "danger",
  },
  collected: {
    activityTitle: "เก็บขยะเรียบร้อยแล้ว",
    notificationTitle: "เก็บขยะเรียบร้อยแล้ว",
    notificationKind: "collected",
    toastTitle: "เก็บขยะเรียบร้อยแล้ว",
    toastDescription: (binName) => `${binName} กลับมาใช้งานได้ตามปกติ`,
    toastVariant: "success",
  },
};

export function actionToStatus(action: BinAction): BinStatus {
  return action === "collected" ? "available" : action;
}

export function actionToKind(action: BinAction): Activity["kind"] {
  return action === "collected" ? "collected" : "status";
}

export function activityTitle(activity: Activity): string {
  return ACTION_COPY[activity.action].activityTitle;
}

export function notificationMessage(
  action: BinAction,
  binName: string,
): string {
  switch (action) {
    case "full":
      return `${binName} ถูกแจ้งว่าเต็มแล้ว กรุณาเก็บขยะโดยเร็ว`;
    case "almost_full":
      return `${binName} ใกล้เต็มแล้ว ควรเตรียมเก็บขยะล่วงหน้า`;
    case "collected":
      return `${binName} กลับมาใช้งานได้ตามปกติหลังเก็บขยะเรียบร้อย`;
    case "available":
      return `${binName} ถูกเปลี่ยนสถานะเป็นถังขยะปกติ`;
  }
}

export function isSameAction(
  currentStatus: BinStatus,
  action: BinAction,
): boolean {
  return actionToStatus(action) === currentStatus;
}

export function computeCounts(
  bins: TrashBin[],
  notifications: AppNotification[],
): BinCounts {
  return {
    total: bins.length,
    available: bins.filter((bin) => bin.status === "available").length,
    almostFull: bins.filter((bin) => bin.status === "almost_full").length,
    full: bins.filter((bin) => bin.status === "full").length,
    unread: notifications.filter((item) => !item.read).length,
  };
}

export function computeOverallLevel(counts: BinCounts): OverallLevel {
  if (counts.full > 0) return "critical";
  if (counts.almostFull > 0) return "attention";
  return "clear";
}

export const OVERALL_COPY: Record<
  OverallLevel,
  { label: string; message: string; dot: string; soft: string; text: string }
> = {
  clear: {
    label: "พร้อมใช้งาน",
    message: "ทุกถังขยะยังใช้งานได้ตามปกติ",
    dot: "bg-[#16A34A]",
    soft: "bg-[#F1F8F2]",
    text: "text-[#166534]",
  },
  attention: {
    label: "ควรเตรียมเก็บ",
    message: "มีถังขยะใกล้เต็ม ควรเตรียมเก็บล่วงหน้า",
    dot: "bg-[#EAB308]",
    soft: "bg-[#FEF9E8]",
    text: "text-[#854D0E]",
  },
  critical: {
    label: "ต้องดำเนินการ",
    message: "มีถังขยะเต็มแล้ว กรุณาเก็บขยะโดยเร็ว",
    dot: "bg-[#EF4444]",
    soft: "bg-[#FEF3F2]",
    text: "text-[#991B1B]",
  },
};
