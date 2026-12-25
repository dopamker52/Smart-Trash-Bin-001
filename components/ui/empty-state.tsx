import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center sm:py-16">
      <div className="relative mb-5">
        <span
          aria-hidden="true"
          className="grid h-[72px] w-[72px] place-items-center rounded-[22px] bg-[#F1F6F2] text-[#3B6B55] ring-1 ring-inset ring-[#DFEAE2]"
        >
          <Icon className="h-7 w-7" strokeWidth={1.8} />
        </span>
        <span
          aria-hidden="true"
          className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-[#BBF7D0]"
        />
      </div>
      <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-[#132A22]">
        {title}
      </h3>
      <p className="mt-2 max-w-sm text-[14px] leading-[1.65] text-slate-500">
        {description}
      </p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
