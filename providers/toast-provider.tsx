"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  CircleAlert,
  CircleCheck,
  Info,
  TriangleAlert,
  X,
  type LucideIcon,
} from "lucide-react";
import { createId } from "@/lib/cn";

export type ToastVariant = "success" | "warning" | "danger" | "info";

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

interface ToastItem extends Required<Omit<ToastInput, "description">> {
  id: string;
  description?: string;
}

interface ToastContextValue {
  toast: (input: ToastInput) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const VARIANT_STYLE: Record<
  ToastVariant,
  { icon: LucideIcon; iconWrap: string; accent: string }
> = {
  success: {
    icon: CircleCheck,
    iconWrap: "bg-[#EAF7ED] text-[#15803D]",
    accent: "bg-[#16A34A]",
  },
  warning: {
    icon: TriangleAlert,
    iconWrap: "bg-[#FEF7E0] text-[#A16207]",
    accent: "bg-[#EAB308]",
  },
  danger: {
    icon: CircleAlert,
    iconWrap: "bg-[#FDECEC] text-[#B91C1C]",
    accent: "bg-[#EF4444]",
  },
  info: {
    icon: Info,
    iconWrap: "bg-[#EEF4F9] text-[#1D4ED8]",
    accent: "bg-[#3B82F6]",
  },
};

const MAX_VISIBLE_TOASTS = 3;
const DEFAULT_DURATION = 4800;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef(new Map<string, ReturnType<typeof setTimeout>>());

  const dismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) clearTimeout(timer);
    timersRef.current.delete(id);
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (input: ToastInput) => {
      const id = createId("toast");
      const duration = input.duration ?? DEFAULT_DURATION;
      const item: ToastItem = {
        id,
        title: input.title,
        description: input.description,
        variant: input.variant ?? "info",
        duration,
      };

      setToasts((current) => {
        const next = [...current, item];
        if (next.length <= MAX_VISIBLE_TOASTS) return next;

        const overflow = next.slice(0, next.length - MAX_VISIBLE_TOASTS);
        overflow.forEach((oldItem) => {
          const oldTimer = timersRef.current.get(oldItem.id);
          if (oldTimer) clearTimeout(oldTimer);
          timersRef.current.delete(oldItem.id);
        });
        return next.slice(-MAX_VISIBLE_TOASTS);
      });

      const timer = setTimeout(() => dismiss(id), duration);
      timersRef.current.set(id, timer);
    },
    [dismiss],
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-label="การแจ้งเตือนจากระบบ"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[90] flex flex-col items-stretch gap-3 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[384px]"
      >
        {toasts.map((item) => (
          <ToastCard key={item.id} item={item} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastCard({
  item,
  onDismiss,
}: {
  item: ToastItem;
  onDismiss: (id: string) => void;
}) {
  const style = VARIANT_STYLE[item.variant];
  const Icon = style.icon;

  return (
    <div
      role="status"
      className="toast-enter pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-2xl border border-[#DFE7E1] bg-white p-4 pr-3 shadow-[0_18px_40px_-18px_rgba(15,46,35,0.35),0_2px_6px_rgba(15,46,35,0.06)]"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1 ${style.accent}`}
      />
      <span
        aria-hidden="true"
        className={`ml-1 grid h-9 w-9 shrink-0 place-items-center rounded-xl ${style.iconWrap}`}
      >
        <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        <p className="text-[14px] font-semibold leading-5 text-[#132A22]">
          {item.title}
        </p>
        {item.description ? (
          <p className="mt-1 text-[13px] leading-[1.45] text-slate-500">
            {item.description}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(item.id)}
        aria-label="ปิดการแจ้งเตือน"
        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast ต้องใช้งานภายใน <ToastProvider>");
  }
  return context;
}
