import type { ReactNode } from "react";
import { StarIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

export function Badge({
  children,
  tone = "gold",
  className,
}: {
  children: ReactNode;
  tone?: "gold" | "muted" | "success" | "pale";
  className?: string;
}) {
  const tones = {
    gold: "bg-gold text-ink",
    muted: "bg-muted text-white",
    success: "bg-success/10 text-success",
    pale: "bg-pale text-brand",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[6px] px-2 py-0.5 text-[11px] font-semibold leading-5",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Rating({
  value,
  count,
  className,
}: {
  value: number;
  count?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center gap-0.5 text-gold">
        {[0, 1, 2, 3, 4].map((index) => (
          <StarIcon
            key={index}
            className={cn("size-3 md:size-3.5", index < Math.round(value) ? "text-gold" : "text-line")}
          />
        ))}
      </div>
      <span className="whitespace-nowrap text-[10px] font-medium text-muted md:text-[11px]">
        {value.toFixed(1).replace(".", ",")}
        {typeof count === "number" ? ` (${count})` : null}
      </span>
    </div>
  );
}
