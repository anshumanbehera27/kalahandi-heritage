"use client";

import { ChevronDown, ChevronUp, Gauge, Zap } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { useDiningStore } from "@/lib/store/diningStore";
import type { DemoSpeed } from "@/types/dining";
import { useOrderAutoAdvance } from "@/lib/useOrderAutoAdvance";

const OPTIONS: { value: DemoSpeed; label: string; seconds: number }[] = [
  { value: "fast", label: "Fast", seconds: 5 },
  { value: "natural", label: "Natural", seconds: 20 },
  { value: "slow", label: "Slow", seconds: 60 },
];

export interface DemoSpeedControlsProps {
  tableId: string;
  orderId: string;
}

export function DemoSpeedControls({ tableId, orderId }: DemoSpeedControlsProps) {
  const demoSpeed = useDiningStore((s) => s.demoSpeed);
  const autoAdvance = useDiningStore((s) => s.autoAdvance);
  const setDemoSpeed = useDiningStore((s) => s.setDemoSpeed);
  const setAutoAdvance = useDiningStore((s) => s.setAutoAdvance);
  const advance = useDiningStore((s) => s.advanceOrderStatus);

  useOrderAutoAdvance(tableId, orderId);

  const [open, setOpen] = useState(false);

  return (
    <section className="rounded-sm border border-dashed border-edge bg-panel/60 p-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between font-sans text-[10px] uppercase tracking-[0.25em] text-gold"
        aria-expanded={open}
      >
        <span className="inline-flex items-center gap-2">
          <Gauge size={12} /> Demo speed · presenter controls
        </span>
        {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      {open && (
        <div className="mt-3 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {OPTIONS.map((o) => (
              <button
                key={o.value}
                type="button"
                onClick={() => setDemoSpeed(o.value)}
                className={cn(
                  "rounded-full border px-3 py-1 font-sans text-[10px] uppercase tracking-[0.2em]",
                  demoSpeed === o.value
                    ? "border-gold bg-gold/15 text-gold"
                    : "border-edge text-muted hover:border-gold hover:text-gold",
                )}
              >
                {o.label} · {o.seconds}s/step
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 font-sans text-[11px] text-paper">
            <input
              type="checkbox"
              checked={autoAdvance}
              onChange={(e) => setAutoAdvance(e.target.checked)}
              className="h-4 w-4 cursor-pointer accent-gold"
            />
            Auto-advance status
          </label>

          <button
            type="button"
            onClick={() => advance(tableId, orderId)}
            className="inline-flex items-center gap-1.5 self-start rounded-sm border border-gold px-3 py-1 font-sans text-[10px] uppercase tracking-[0.2em] text-gold hover:bg-gold/10"
          >
            <Zap size={12} /> Advance now
          </button>

          <p className="font-sans text-[11px] text-ember">
            Changes affect every open tab via <code className="text-gold">storage</code> event.
          </p>
        </div>
      )}
    </section>
  );
}
