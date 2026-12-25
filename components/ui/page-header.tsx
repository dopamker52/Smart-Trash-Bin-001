import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <header className="fade-up flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 max-w-2xl">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#15803D]">
          {eyebrow}
        </p>
        <h1 className="mt-2.5 text-[28px] font-semibold leading-[1.22] tracking-[-0.025em] text-[#0F2E23] sm:text-[34px]">
          {title}
        </h1>
        <p className="mt-2.5 text-[14.5px] leading-[1.7] text-slate-500 sm:text-[15px]">
          {description}
        </p>
      </div>
      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {actions}
        </div>
      ) : null}
    </header>
  );
}
