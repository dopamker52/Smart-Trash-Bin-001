export type BinStatus = "available" | "almost_full" | "full";

/** สถานะที่หัวหน้าห้องเลือกได้ รวมถึงการกด "เก็บขยะเรียบร้อย" */
export type BinAction = BinStatus | "collected";

export type ActivityKind = "status" | "collected";

export type NotificationKind = "full" | "almost_full" | "available" | "collected";

export interface TrashBin {
  id: string;
  name: string;
  shortName: string;
  location: string;
  status: BinStatus;
  /** เปอร์เซ็นต์ปริมาณขยะโดยประมาณ (ข้อมูลจำลอง ไม่ได้มาจากเซนเซอร์) */
  fillPercent: number;
  updatedAt: number;
  updatedBy: string;
}

export interface Activity {
  id: string;
  binId: string;
  binName: string;
  binShortName: string;
  action: BinAction;
  kind: ActivityKind;
  fromStatus: BinStatus;
  toStatus: BinStatus;
  timestamp: number;
  actor: string;
}

export interface AppNotification {
  id: string;
  binId: string;
  binName: string;
  kind: NotificationKind;
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
}

export interface BinCounts {
  total: number;
  available: number;
  almostFull: number;
  full: number;
  unread: number;
}

/** สถานะภาพรวมของทั้งโรงเรียน */
export type OverallLevel = "clear" | "attention" | "critical";

export interface DemoState {
  version: 1;
  bins: TrashBin[];
  activities: Activity[];
  notifications: AppNotification[];
  selectedBinId: string;
}
