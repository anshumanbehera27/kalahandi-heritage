"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import type { Portion } from "@/types/dining";
import { formatPaise } from "@/lib/pricing";

export interface PortionSelectorProps {
  value: Portion;
  onChange: (next: Portion) => void;
  halfPricePaise: number;
  fullPricePaise: number;
}

export function PortionSelector({
  value,
  onChange,
  halfPricePaise,
  fullPricePaise,
}: PortionSelectorProps) {
  const options: { value: Portion; label: string; price: number }[] = [
    { value: "half", label: "Half", price: halfPricePaise },
    { value: "full", label: "Full", price: fullPricePaise },
  ];

  return (
    <div className="flex flex-col gap-2">
      <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
        Portion
      </p>
      <div className="relative inline-flex w-full rounded-full border border-edge bg-cocoa p-1">
        {options.map((o) => {
          const active = value === o.value;
          return (
            <button
              key={o.value}
              type="button"
              onClick={() => onChange(o.value)}
              className={cn(
                "relative z-10 flex flex-1 flex-col items-center gap-0.5 rounded-full px-3 py-2 font-sans text-xs transition-colors",
                active ? "text-cocoa" : "text-muted hover:text-paper",
              )}
            >
              {active && (
                <motion.span
                  layoutId="portion-pill"
                  className="absolute inset-0 rounded-full bg-gold"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span className="relative font-sans uppercase tracking-[0.18em]">
                {o.label}
              </span>
              <span className="relative font-display text-sm">
                {formatPaise(o.price)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
