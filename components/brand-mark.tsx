import { cn } from "@/lib/cn";

interface BrandMarkProps {
  className?: string;
  /** ขนาดของกล่องไอคอน เช่น "h-10 w-10" */
  boxClassName?: string;
}

/** โลโก้แบรนด์ Smart Trash Bin: ถังขยะลายเส้นพร้อมจุดเซนเซอร์จำลอง */
export function BrandMark({
  className,
  boxClassName = "h-10 w-10",
}: BrandMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid shrink-0 place-items-center rounded-[13px] bg-[#DDF3E4] text-[#0F2E23]",
        boxClassName,
        className,
      )}
    >
      <svg viewBox="0 0 32 32" fill="none" className="h-[68%] w-[68%]">
        <path
          d="M8.6 11.2h14.8l-1.25 13.1a2 2 0 0 1-2 1.8H11.85a2 2 0 0 1-2-1.8L8.6 11.2Z"
          fill="currentColor"
        />
        <path
          d="M7.2 9.1h17.6"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M12.7 6.7h6.6"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect x="13" y="14.2" width="1.9" height="8" rx="0.95" fill="#86EFAC" />
        <rect x="17.1" y="14.2" width="1.9" height="8" rx="0.95" fill="#86EFAC" />
        <circle cx="24.7" cy="7.4" r="4.3" fill="#16A34A" />
        <circle cx="24.7" cy="7.4" r="1.6" fill="#F0FDF4" />
      </svg>
    </span>
  );
}
