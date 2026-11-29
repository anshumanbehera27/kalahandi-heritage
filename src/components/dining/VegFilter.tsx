"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export type VegFilterValue = "all" | "veg";

export interface VegFilterProps {
  value: VegFilterValue;
  onChange: (next: VegFilterValue) => void;
}

const OPTIONS: { value: VegFilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "veg", label: "Veg only" },
];

export function VegFilter({ value, onChange }: VegFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Dietary filter"
      className="relative inline-flex items-center rounded-full border border-edge bg-panel p-0.5"
    >
      {OPTIONS.map((o) => {
        const active = value === o.value;
        return (
          <button
            key={o.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "relative z-10 rounded-full px-3 py-1 font-sans text-[10px] uppercase tracking-[0.2em] transition-colors",
              active ? "text-cocoa" : "text-muted hover:text-paper",
            )}
            type="button"
          >
            {active && (
              <motion.span
                layoutId="veg-filter-pill"
                className="absolute inset-0 rounded-full bg-gold"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
