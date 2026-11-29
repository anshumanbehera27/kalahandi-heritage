import { cn } from "@/lib/cn";

export interface HeritageSignatureBadgeProps {
  size?: "sm" | "md";
  className?: string;
}

export function HeritageSignatureBadge({
  size = "sm",
  className,
}: HeritageSignatureBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-gold/15 font-sans uppercase text-gold",
        size === "sm"
          ? "px-2 py-0.5 text-[9px] tracking-[0.22em]"
          : "px-3 py-1 text-[10px] tracking-[0.25em]",
        className,
      )}
    >
      <span
        aria-hidden
        className="inline-block h-1 w-1 rounded-full bg-gold"
      />
      Heritage Signature
    </span>
  );
}
