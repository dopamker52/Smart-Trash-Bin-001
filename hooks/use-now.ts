"use client";

import { useEffect, useState } from "react";

/** เวลาปัจจุบันบนเครื่องผู้ใช้ อัปเดตเป็นระยะเพื่อให้ข้อความ "นาทีที่แล้ว" ไม่ค้าง */
export function useNow(intervalMs: number = 30_000): number {
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  return now;
}
