import { cn } from "@/lib/cn";

type LoadingVariant = "overview" | "status" | "list";

function HeaderSkeleton() {
  return (
    <div>
      <div className="skeleton h-3 w-24" />
      <div className="skeleton mt-4 h-9 w-[min(320px,78%)]" />
      <div className="skeleton mt-3 h-4 w-[min(440px,92%)]" />
    </div>
  );
}

function PanelSkeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton", className)} />;
}

export function PageLoading({ variant = "overview" }: { variant?: LoadingVariant }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className="space-y-7"
    >
      <span className="sr-only">กำลังโหลดข้อมูลจำลอง…</span>
      <HeaderSkeleton />

      {variant === "overview" ? (
        <>
          <PanelSkeleton className="h-[76px] w-full rounded-2xl" />
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[#E4EAE5] bg-[#E4EAE5] lg:grid-cols-4">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="bg-white p-5 sm:p-6">
                <div className="skeleton h-3 w-20" />
                <div className="skeleton mt-4 h-9 w-14" />
                <div className="skeleton mt-3 h-3 w-24" />
              </div>
            ))}
          </div>
          <div className="grid gap-5 lg:grid-cols-12">
            <PanelSkeleton className="h-[440px] rounded-[28px] lg:col-span-7" />
            <PanelSkeleton className="h-[440px] rounded-[28px] lg:col-span-5" />
          </div>
          <div className="grid gap-5 lg:grid-cols-12">
            <PanelSkeleton className="h-[280px] rounded-[28px] lg:col-span-7" />
            <PanelSkeleton className="h-[280px] rounded-[28px] lg:col-span-5" />
          </div>
        </>
      ) : null}

      {variant === "status" ? (
        <>
          <PanelSkeleton className="h-[52px] w-full max-w-xl rounded-2xl" />
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="order-2 grid gap-4 sm:grid-cols-2 lg:order-1 lg:col-span-8">
              {[0, 1, 2, 3].map((item) => (
                <PanelSkeleton key={item} className="h-[292px] rounded-[24px]" />
              ))}
            </div>
            <PanelSkeleton className="order-1 h-[480px] rounded-[28px] lg:order-2 lg:col-span-4" />
          </div>
        </>
      ) : null}

      {variant === "list" ? (
        <>
          <PanelSkeleton className="h-[46px] w-full max-w-sm rounded-xl" />
          <div className="overflow-hidden rounded-[28px] border border-[#E4EAE5] bg-white">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-start gap-4 border-b border-[#EDF1EE] p-5 last:border-b-0 sm:p-6"
              >
                <PanelSkeleton className="h-11 w-11 shrink-0 rounded-[14px]" />
                <div className="min-w-0 flex-1">
                  <div className="skeleton h-4 w-2/5" />
                  <div className="skeleton mt-2.5 h-3.5 w-4/5" />
                  <div className="skeleton mt-3 h-3 w-24" />
                </div>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
