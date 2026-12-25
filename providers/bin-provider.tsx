"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createId, wait } from "@/lib/cn";
import { ACTOR_NAME, createMockState } from "@/lib/mock-data";
import { localDemoRepository } from "@/lib/repository";
import { useToast } from "@/providers/toast-provider";
import {
  ACTION_COPY,
  actionToKind,
  actionToStatus,
  computeCounts,
  computeOverallLevel,
  FILL_BY_ACTION,
  isSameAction,
  notificationMessage,
} from "@/lib/status";
import type {
  Activity,
  AppNotification,
  BinAction,
  BinCounts,
  DemoState,
  OverallLevel,
  TrashBin,
} from "@/lib/types";

export type UpdateOutcome = "updated" | "unchanged" | "busy" | "missing";

interface BinContextValue {
  ready: boolean;
  bins: TrashBin[];
  activities: Activity[];
  notifications: AppNotification[];
  selectedBinId: string;
  selectedBin: TrashBin | null;
  counts: BinCounts;
  overallLevel: OverallLevel;
  lastUpdatedAt: number | null;
  updatingBinId: string | null;
  selectBin: (binId: string) => void;
  updateBinStatus: (binId: string, action: BinAction) => Promise<UpdateOutcome>;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetDemo: () => void;
}

type ReducerAction =
  | { type: "hydrate"; payload: DemoState }
  | { type: "reset"; payload: DemoState }
  | { type: "select_bin"; binId: string }
  | {
      type: "apply_status";
      binId: string;
      action: BinAction;
      at: number;
      activityId: string;
      notificationId: string;
    }
  | { type: "mark_read"; id: string }
  | { type: "mark_all_read" };

const EMPTY_COUNTS: BinCounts = {
  total: 0,
  available: 0,
  almostFull: 0,
  full: 0,
  unread: 0,
};

const NO_CHANGE_DESCRIPTION: Record<Exclude<BinAction, "collected">, string> = {
  available: "ถังขยะนี้เป็นถังขยะปกติอยู่แล้ว",
  almost_full: "ถังขยะนี้ถูกแจ้งว่าใกล้เต็มอยู่แล้ว",
  full: "ถังขยะนี้ถูกแจ้งว่าเต็มอยู่แล้ว รอการเก็บขยะ",
};

const MAX_ACTIVITIES = 80;
const MAX_NOTIFICATIONS = 40;

function reducer(state: DemoState | null, action: ReducerAction): DemoState | null {
  switch (action.type) {
    case "hydrate":
    case "reset":
      return action.payload;

    case "select_bin": {
      if (!state) return state;
      if (!state.bins.some((bin) => bin.id === action.binId)) return state;
      if (state.selectedBinId === action.binId) return state;
      return { ...state, selectedBinId: action.binId };
    }

    case "apply_status": {
      if (!state) return state;
      const bin = state.bins.find((item) => item.id === action.binId);
      if (!bin) return state;

      const toStatus = actionToStatus(action.action);
      const copy = ACTION_COPY[action.action];
      const updatedBin: TrashBin = {
        ...bin,
        status: toStatus,
        fillPercent: FILL_BY_ACTION[action.action],
        updatedAt: action.at,
        updatedBy: ACTOR_NAME,
      };

      const activity: Activity = {
        id: action.activityId,
        binId: bin.id,
        binName: bin.name,
        binShortName: bin.shortName,
        action: action.action,
        kind: actionToKind(action.action),
        fromStatus: bin.status,
        toStatus,
        timestamp: action.at,
        actor: ACTOR_NAME,
      };

      const notification: AppNotification = {
        id: action.notificationId,
        binId: bin.id,
        binName: bin.name,
        kind: copy.notificationKind,
        title: copy.notificationTitle,
        message: notificationMessage(action.action, bin.name),
        timestamp: action.at,
        read: false,
      };

      return {
        ...state,
        bins: state.bins.map((item) =>
          item.id === action.binId ? updatedBin : item,
        ),
        activities: [activity, ...state.activities].slice(0, MAX_ACTIVITIES),
        notifications: [notification, ...state.notifications].slice(
          0,
          MAX_NOTIFICATIONS,
        ),
      };
    }

    case "mark_read": {
      if (!state) return state;
      let changed = false;
      const notifications = state.notifications.map((item) => {
        if (item.id !== action.id || item.read) return item;
        changed = true;
        return { ...item, read: true };
      });
      return changed ? { ...state, notifications } : state;
    }

    case "mark_all_read": {
      if (!state) return state;
      if (state.notifications.every((item) => item.read)) return state;
      return {
        ...state,
        notifications: state.notifications.map((item) =>
          item.read ? item : { ...item, read: true },
        ),
      };
    }

    default:
      return state;
  }
}

const BinContext = createContext<BinContextValue | null>(null);

export function BinProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, null);
  const [ready, setReady] = useState(false);
  const [updatingBinId, setUpdatingBinId] = useState<string | null>(null);
  const stateRef = useRef<DemoState | null>(null);
  const updatingRef = useRef<string | null>(null);
  const { toast } = useToast();

  // จัดเก็บ state ล่าสุดไว้ให้ callback อ่านค่าได้โดยไม่ต้องสร้างใหม่ทุกครั้ง
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // โหลดข้อมูลจำลองจาก repository (ปัจจุบันคือ localStorage)
  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      const stored = await localDemoRepository.load();
      if (cancelled) return;

      const nextState = stored ?? createMockState();
      stateRef.current = nextState;
      dispatch({ type: "hydrate", payload: nextState });
      setReady(true);
    }

    void hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  // บันทึกทุกการเปลี่ยนแปลงลง localStorage เพื่อให้รีเฟรชแล้วข้อมูลยังอยู่
  useEffect(() => {
    if (!ready || !state) return;
    void localDemoRepository.save(state);
  }, [ready, state]);

  const selectBin = useCallback((binId: string) => {
    dispatch({ type: "select_bin", binId });
  }, []);

  const updateBinStatus = useCallback(
    async (binId: string, action: BinAction): Promise<UpdateOutcome> => {
      if (updatingRef.current) return "busy";

      const current = stateRef.current;
      const bin = current?.bins.find((item) => item.id === binId);
      if (!bin) return "missing";

      // ปุ่มสถานะที่ตรงกับสถานะปัจจุบันจะไม่สร้างประวัติซ้ำ
      // ส่วน "เก็บขยะเรียบร้อย" เป็นการกระทำ จึงบันทึกได้เสมอแม้ถังจะพร้อมใช้งานอยู่แล้ว
      if (action !== "collected" && isSameAction(bin.status, action)) {
        toast({
          variant: "info",
          title: "สถานะนี้แสดงอยู่แล้ว",
          description: NO_CHANGE_DESCRIPTION[action],
        });
        return "unchanged";
      }

      updatingRef.current = binId;
      setUpdatingBinId(binId);

      try {
        // จำลองเวลาบันทึกข้อมูลเสมือนเชื่อมต่อฐานข้อมูลจริง
        await wait(520);

        const at = Date.now();
        dispatch({
          type: "apply_status",
          binId,
          action,
          at,
          activityId: createId("act"),
          notificationId: createId("ntf"),
        });

        const copy = ACTION_COPY[action];
        toast({
          variant: copy.toastVariant,
          title: copy.toastTitle,
          description: copy.toastDescription(bin.name),
        });
        return "updated";
      } finally {
        updatingRef.current = null;
        setUpdatingBinId(null);
      }
    },
    [toast],
  );

  const markNotificationRead = useCallback((id: string) => {
    dispatch({ type: "mark_read", id });
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    dispatch({ type: "mark_all_read" });
  }, []);

  const resetDemo = useCallback(() => {
    if (updatingRef.current) {
      toast({
        variant: "info",
        title: "กำลังบันทึกสถานะ",
        description: "รอให้การอัปเดตเสร็จสิ้นก่อนรีเซ็ตข้อมูลจำลอง",
      });
      return;
    }
    const fresh = createMockState(Date.now());
    stateRef.current = fresh;
    dispatch({ type: "reset", payload: fresh });
    toast({
      variant: "info",
      title: "รีเซ็ตข้อมูลจำลองแล้ว",
      description: "ระบบกลับสู่ข้อมูลตัวอย่างเริ่มต้นของโหมดสาธิต",
    });
  }, [toast]);

  const value = useMemo<BinContextValue>(() => {
    const bins = state?.bins ?? [];
    const activities = state?.activities ?? [];
    const notifications = state?.notifications ?? [];
    const counts = state ? computeCounts(bins, notifications) : EMPTY_COUNTS;
    const selectedBinId = state?.selectedBinId ?? "";
    const selectedBin =
      bins.find((bin) => bin.id === selectedBinId) ?? bins[0] ?? null;
    const lastUpdatedAt =
      bins.length > 0 ? Math.max(...bins.map((bin) => bin.updatedAt)) : null;

    return {
      ready,
      bins,
      activities,
      notifications,
      selectedBinId: selectedBin?.id ?? "",
      selectedBin,
      counts,
      overallLevel: computeOverallLevel(counts),
      lastUpdatedAt,
      updatingBinId,
      selectBin,
      updateBinStatus,
      markNotificationRead,
      markAllNotificationsRead,
      resetDemo,
    };
  }, [
    ready,
    state,
    updatingBinId,
    selectBin,
    updateBinStatus,
    markNotificationRead,
    markAllNotificationsRead,
    resetDemo,
  ]);

  return <BinContext.Provider value={value}>{children}</BinContext.Provider>;
}

export function useBins(): BinContextValue {
  const context = useContext(BinContext);
  if (!context) {
    throw new Error("useBins ต้องใช้งานภายใน <BinProvider>");
  }
  return context;
}
