import {
  Bell,
  CircleCheckBig,
  Siren,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import type { NotificationKind } from "@/lib/types";

export interface NotificationMeta {
  label: string;
  icon: LucideIcon;
  iconWrap: string;
  text: string;
}

export const NOTIFICATION_META: Record<NotificationKind, NotificationMeta> = {
  full: {
    label: "ถังขยะเต็ม",
    icon: Siren,
    iconWrap: "bg-[#FDECEC] text-[#B91C1C]",
    text: "text-[#991B1B]",
  },
  almost_full: {
    label: "ถังขยะใกล้เต็ม",
    icon: TriangleAlert,
    iconWrap: "bg-[#FEF7E0] text-[#A16207]",
    text: "text-[#854D0E]",
  },
  collected: {
    label: "เก็บขยะเรียบร้อย",
    icon: CircleCheckBig,
    iconWrap: "bg-[#EAF7ED] text-[#15803D]",
    text: "text-[#166534]",
  },
  available: {
    label: "อัปเดตสถานะ",
    icon: Bell,
    iconWrap: "bg-[#EAF7ED] text-[#15803D]",
    text: "text-[#166534]",
  },
};

export const NOTIFICATION_KINDS: NotificationKind[] = [
  "full",
  "almost_full",
  "collected",
  "available",
];
