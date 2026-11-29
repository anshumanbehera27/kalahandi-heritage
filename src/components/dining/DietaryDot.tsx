import { cn } from "@/lib/cn";
import type { DietaryType } from "@/data/menu";

export function DietaryDot({ type }: { type: DietaryType }) {
  const label = type === "veg" ? "Veg" : "Non-veg";
  return (
    <span
      className="inline-flex items-center gap-1"
      title={label}
      aria-label={label}
    >
      <span
        className={cn(
          "inline-flex h-3 w-3 items-center justify-center rounded-xs border",
          type === "veg" ? "border-emerald-500/70" : "border-rose-500/70",
        )}
      >
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            type === "veg" ? "bg-emerald-500" : "bg-rose-500",
          )}
        />
      </span>
    </span>
  );
}
