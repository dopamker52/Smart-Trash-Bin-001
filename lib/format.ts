const THAI_LOCALE = "th-TH-u-ca-buddhist";

const pad = (value: number): string => value.toString().padStart(2, "0");

/** 10:30 น. */
export function formatThaiTime(timestamp: number): string {
  const date = new Date(timestamp);
  return `${pad(date.getHours())}:${pad(date.getMinutes())} น.`;
}

/** 25 ธ.ค. 2569 */
export function formatThaiDate(timestamp: number): string {
  return new Intl.DateTimeFormat(THAI_LOCALE, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(timestamp));
}

/** วันศุกร์ที่ 25 ธันวาคม 2569 */
export function formatThaiLongDate(timestamp: number): string {
  return new Intl.DateTimeFormat(THAI_LOCALE, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(timestamp));
}

export function startOfDay(timestamp: number): number {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

/** เช่น เมื่อสักครู่ / 12 นาทีที่แล้ว / 2 ชั่วโมงที่แล้ว */
export function formatRelativeTime(
  timestamp: number,
  now: number = Date.now(),
): string {
  const diff = Math.max(0, now - timestamp);
  const minutes = Math.floor(diff / 60_000);

  if (minutes < 1) return "เมื่อสักครู่";
  if (minutes < 60) return `${minutes} นาทีที่แล้ว`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} ชั่วโมงที่แล้ว`;

  const days = Math.floor(hours / 24);
  if (days === 1) return `เมื่อวานนี้ · ${formatThaiTime(timestamp)}`;
  if (days < 7) return `${days} วันก่อน`;

  return formatThaiDate(timestamp);
}

/** หัวข้อกลุ่มวันที่ในหน้า Activity History */
export function formatDayLabel(timestamp: number, now: number = Date.now()): string {
  const dayDiff = Math.round(
    (startOfDay(now) - startOfDay(timestamp)) / 86_400_000,
  );

  if (dayDiff === 0) return "วันนี้";
  if (dayDiff === 1) return "เมื่อวานนี้";

  return new Intl.DateTimeFormat(THAI_LOCALE, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(timestamp));
}

/** key สำหรับจัดกลุ่มรายการตามวัน (เวลาท้องถิ่น) */
export function dayKey(timestamp: number): string {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
