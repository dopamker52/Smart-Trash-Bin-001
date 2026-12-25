import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "soft" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary:
    "bg-[#0F2E23] text-white shadow-[0_1px_2px_rgba(15,46,35,0.22)] hover:bg-[#184534] active:bg-[#0B231A]",
  secondary:
    "border border-[#DCE4DE] bg-white text-[#132A22] hover:border-[#C3D1C7] hover:bg-[#F5F8F5] active:bg-[#EEF3EF]",
  soft: "bg-[#EAF7ED] text-[#166534] hover:bg-[#DCF2E2] active:bg-[#CFECDA]",
  ghost:
    "text-slate-600 hover:bg-[#EDF2EE] hover:text-[#132A22] active:bg-[#E5ECE7]",
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  sm: "h-9 gap-1.5 rounded-[10px] px-3 text-[13px]",
  md: "h-11 gap-2 rounded-xl px-4 text-[14px]",
  lg: "h-12 gap-2 rounded-[14px] px-5 text-[15px]",
};

export function buttonClassName({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    "inline-flex shrink-0 items-center justify-center whitespace-nowrap font-medium transition-[background-color,border-color,color,box-shadow] duration-150 disabled:pointer-events-none disabled:opacity-50",
    VARIANT_CLASS[variant],
    SIZE_CLASS[size],
    className,
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ variant = "primary", size = "md", className, type, ...props }, ref) {
    return (
      <button
        ref={ref}
        type={type ?? "button"}
        className={buttonClassName({ variant, size, className })}
        {...props}
      />
    );
  },
);
