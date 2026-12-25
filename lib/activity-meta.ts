import {
  CheckCheck,
  CircleCheck,
  Siren,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { STATUS_THEME } from "@/lib/status";
import type { Activity } from "@/lib/types";

export interface ActivityVisual {
  icon: LucideIcon;
  wrap: string;
}

/** ไอคอนและสีประจำรายการประวัติ ตามการกระทำและสถานะปลายทาง */
export function getActivityVisual(activity: Activity): ActivityVisual {
  if (activity.kind === "collected") {
    return {
      icon: CheckCheck,
      wrap: "bg-[#EAF7ED] text-[#15803D]",
    };
  }

  const theme = STATUS_THEME[activity.toStatus];
  const icon =
    activity.toStatus === "full"
      ? Siren
      : activity.toStatus === "almost_full"
        ? TriangleAlert
        : CircleCheck;

  return { icon, wrap: theme.iconWrap };
}
