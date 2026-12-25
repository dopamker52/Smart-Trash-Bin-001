import { ACTION_COPY, notificationMessage } from "@/lib/status";
import type {
  Activity,
  AppNotification,
  BinAction,
  BinStatus,
  DemoState,
  TrashBin,
} from "@/lib/types";

export const DEMO_SCHOOL_NAME = "โรงเรียนสวนวิทยา";
export const DEMO_SCHOOL_SHORT_NAME = "สวนวิทยา";
export const DEMO_CLASS_NAME = "ม.6/2";
export const ACTOR_NAME = "ณภัทร ศรีสุข";
export const ACTOR_ROLE = "หัวหน้าห้อง ม.6/2";
export const ACTOR_INITIALS = "ณ";

const MINUTE = 60_000;

/**
 * ข้อมูลจำลองสำหรับโหมดสาธิต (Demo Mode)
 * สร้างเวลาจาก "ตอนนี้" เพื่อให้ตัวอย่างประวัติและการแจ้งเตือนดูเป็นปัจจุบัน
 * ไม่ได้มาจากเซนเซอร์หรืออุปกรณ์จริงใด ๆ
 */
export function createMockState(now: number = Date.now()): DemoState {
  const bins: TrashBin[] = [
    {
      id: "bin-class-62",
      name: "ถังขยะห้อง ม.6/2",
      shortName: "ม.6/2",
      location: "อาคารเรียน 2 · ชั้น 3",
      status: "almost_full",
      fillPercent: 76,
      updatedAt: now - 12 * MINUTE,
      updatedBy: ACTOR_NAME,
    },
    {
      id: "bin-canteen",
      name: "ถังขยะโรงอาหาร",
      shortName: "โรงอาหาร",
      location: "อาคารอเนกประสงค์ · โซนที่นั่งกลาง",
      status: "full",
      fillPercent: 100,
      updatedAt: now - 26 * MINUTE,
      updatedBy: "ทีมสวัสดิการนักเรียน",
    },
    {
      id: "bin-library",
      name: "ถังขยะหน้าห้องสมุด",
      shortName: "ห้องสมุด",
      location: "อาคารเรียน 1 · ชั้น 1",
      status: "available",
      fillPercent: 24,
      updatedAt: now - 68 * MINUTE,
      updatedBy: ACTOR_NAME,
    },
    {
      id: "bin-science",
      name: "ถังขยะอาคารวิทยาศาสตร์",
      shortName: "วิทยาศาสตร์",
      location: "อาคารวิทยาศาสตร์ · ชั้น 2",
      status: "available",
      fillPercent: 32,
      updatedAt: now - 132 * MINUTE,
      updatedBy: "ทีมแม่บ้านประจำอาคาร",
    },
  ];

  type SeedActivity = {
    minutesAgo: number;
    binId: string;
    action: BinAction;
    fromStatus: BinStatus;
    actor: string;
  };

  const activitySeeds: SeedActivity[] = [
    {
      minutesAgo: 12,
      binId: "bin-class-62",
      action: "almost_full",
      fromStatus: "available",
      actor: ACTOR_NAME,
    },
    {
      minutesAgo: 26,
      binId: "bin-canteen",
      action: "full",
      fromStatus: "almost_full",
      actor: "ทีมสวัสดิการนักเรียน",
    },
    {
      minutesAgo: 54,
      binId: "bin-canteen",
      action: "almost_full",
      fromStatus: "available",
      actor: "ทีมสวัสดิการนักเรียน",
    },
    {
      minutesAgo: 68,
      binId: "bin-library",
      action: "collected",
      fromStatus: "almost_full",
      actor: ACTOR_NAME,
    },
    {
      minutesAgo: 104,
      binId: "bin-library",
      action: "almost_full",
      fromStatus: "available",
      actor: "ปุณณ์ (หัวหน้าห้อง ม.6/3)",
    },
    {
      minutesAgo: 132,
      binId: "bin-science",
      action: "collected",
      fromStatus: "full",
      actor: "ทีมแม่บ้านประจำอาคาร",
    },
    {
      minutesAgo: 170,
      binId: "bin-science",
      action: "full",
      fromStatus: "almost_full",
      actor: "ธีร์ (หัวหน้าห้อง ม.5/1)",
    },
    {
      minutesAgo: 195,
      binId: "bin-science",
      action: "almost_full",
      fromStatus: "available",
      actor: "ธีร์ (หัวหน้าห้อง ม.5/1)",
    },
  ];

  const activities: Activity[] = activitySeeds.map((seed, index) => {
    const bin = bins.find((item) => item.id === seed.binId)!;
    return {
      id: `mock-activity-${index + 1}`,
      binId: bin.id,
      binName: bin.name,
      binShortName: bin.shortName,
      action: seed.action,
      kind: seed.action === "collected" ? "collected" : "status",
      fromStatus: seed.fromStatus,
      toStatus: seed.action === "collected" ? "available" : seed.action,
      timestamp: now - seed.minutesAgo * MINUTE,
      actor: seed.actor,
    };
  });

  const notificationSeeds: Array<{
    minutesAgo: number;
    binId: string;
    action: BinAction;
    read: boolean;
  }> = [
    { minutesAgo: 12, binId: "bin-class-62", action: "almost_full", read: false },
    { minutesAgo: 26, binId: "bin-canteen", action: "full", read: false },
    { minutesAgo: 68, binId: "bin-library", action: "collected", read: true },
    { minutesAgo: 132, binId: "bin-science", action: "collected", read: true },
  ];

  const notifications: AppNotification[] = notificationSeeds.map(
    (seed, index) => {
      const bin = bins.find((item) => item.id === seed.binId)!;
      const copy = ACTION_COPY[seed.action];
      return {
        id: `mock-notification-${index + 1}`,
        binId: bin.id,
        binName: bin.name,
        kind: copy.notificationKind,
        title: copy.notificationTitle,
        message: notificationMessage(seed.action, bin.name),
        timestamp: now - seed.minutesAgo * MINUTE,
        read: seed.read,
      };
    },
  );

  return {
    version: 1,
    bins,
    activities,
    notifications,
    selectedBinId: bins[0].id,
  };
}
