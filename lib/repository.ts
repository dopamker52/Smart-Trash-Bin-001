import type { DemoState } from "@/lib/types";

const STORAGE_KEY = "smart-trash-bin:demo:v1";

/**
 * ชั้นเชื่อมต่อข้อมูลของแอป
 * ตอนนี้ใช้ localStorage เพื่อจำลองฐานข้อมูลบนเบราว์เซอร์
 * ในอนาคตสามารถสร้าง SupabaseBinRepository ที่ implement interface นี้
 * แล้วสลับมาใช้ใน BinProvider ได้โดยไม่ต้องแก้หน้า UI
 */
export interface BinRepository {
  load(): Promise<DemoState | null>;
  save(state: DemoState): Promise<void>;
  clear(): Promise<void>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStoredState(value: unknown): value is DemoState {
  if (!isRecord(value) || value.version !== 1) return false;

  const { bins, activities, notifications, selectedBinId } = value;
  if (!Array.isArray(bins) || bins.length === 0) return false;
  if (!Array.isArray(activities) || !Array.isArray(notifications)) return false;
  if (typeof selectedBinId !== "string") return false;

  const binsAreValid = bins.every(
    (bin) =>
      isRecord(bin) &&
      typeof bin.id === "string" &&
      typeof bin.name === "string" &&
      (bin.status === "available" ||
        bin.status === "almost_full" ||
        bin.status === "full") &&
      typeof bin.fillPercent === "number" &&
      typeof bin.updatedAt === "number",
  );
  if (!binsAreValid) return false;

  const activitiesAreValid = activities.every(
    (item) =>
      isRecord(item) &&
      typeof item.id === "string" &&
      typeof item.binId === "string" &&
      typeof item.action === "string" &&
      typeof item.timestamp === "number",
  );
  if (!activitiesAreValid) return false;

  const notificationsAreValid = notifications.every(
    (item) =>
      isRecord(item) &&
      typeof item.id === "string" &&
      typeof item.binId === "string" &&
      typeof item.title === "string" &&
      typeof item.timestamp === "number" &&
      typeof item.read === "boolean",
  );
  return notificationsAreValid;
}

/** คืนค่า state ที่ normalize แล้ว หรือ null หากไม่พบ/ข้อมูลเสียหาย */
function parseState(raw: string): DemoState | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isStoredState(parsed)) return null;

    const bins = parsed.bins;
    const selectedBinId = bins.some((bin) => bin.id === parsed.selectedBinId)
      ? parsed.selectedBinId
      : bins[0].id;

    return {
      version: 1,
      // คงลำดับถังตามที่บันทึกไว้ เพื่อให้แถบเลือกถังและการ์ดไม่สลับตำแหน่งหลังรีเฟรช
      bins: [...bins],
      activities: [...parsed.activities].sort(
        (a, b) => b.timestamp - a.timestamp,
      ),
      notifications: [...parsed.notifications].sort(
        (a, b) => b.timestamp - a.timestamp,
      ),
      selectedBinId,
    };
  } catch {
    return null;
  }
}

export const localDemoRepository: BinRepository = {
  async load() {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? parseState(raw) : null;
    } catch {
      return null;
    }
  },

  async save(state) {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // หากพื้นที่จัดเก็บเต็มหรือถูกปิดใช้งาน แอปยังใช้งานต่อได้ในหน่วยความจำ
    }
  },

  async clear() {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ไม่ต้องทำอะไรเพิ่มเติม
    }
  },
};

export { STORAGE_KEY };
