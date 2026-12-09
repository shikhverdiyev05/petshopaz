import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost" | "white" | "navy";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-gold text-ink hover:bg-gold-dark",
  outline: "border border-line bg-white text-ink hover:border-brand hover:text-brand",
  ghost: "text-muted hover:text-brand",
  white: "bg-white text-navy hover:bg-pale",
  navy: "bg-navy text-white hover:bg-deep",
};

const sizes: Record<Size, string> = {
  sm: "h-9 rounded-[8px] px-3 text-[13px]",
  md: "h-11 rounded-[10px] px-5 text-sm",
  lg: "h-12 rounded-[10px] px-6 text-[15px]",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({ variant = "primary", size = "md", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, size, className)} {...props} />;
}
