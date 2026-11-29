"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Flame, Soup, Utensils, Receipt } from "lucide-react";
import type { OrderStatus } from "@/types/dining";
import { useReducedMotion } from "@/lib/motion";

const STEPS: {
  key: OrderStatus;
  label: string;
  caption: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  { key: "received", label: "Received", caption: "Kitchen acknowledged", Icon: Receipt },
  { key: "preparing", label: "Preparing", caption: "Clay-pot & tandoor", Icon: Flame },
  { key: "ready", label: "Ready", caption: "On the pass", Icon: Soup },
  { key: "served", label: "Served", caption: "Enjoy", Icon: Utensils },
];

const indexOfStatus = (status: OrderStatus) =>
  STEPS.findIndex((s) => s.key === status);

export interface OrderTrackerProps {
  status: OrderStatus;
  placedAt: number;
  statusUpdatedAt: number;
}

export function OrderTracker({ status, placedAt, statusUpdatedAt }: OrderTrackerProps) {
  const reduced = useReducedMotion();
  const current = indexOfStatus(status);
  const progress = current / (STEPS.length - 1);

  const elapsed = useElapsed(placedAt);
  const stepElapsed = useElapsed(statusUpdatedAt);

  return (
    <section className="rounded-sm border border-edge bg-panel p-6">
      <div className="mb-6 flex items-center justify-between">
        <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
          Live tracker · demo
        </p>
        <p className="font-sans text-[11px] text-muted">
          Placed {formatElapsed(elapsed)} ago
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-5 right-5 top-5 h-px bg-edge" />
        <motion.div
          className="absolute left-5 top-5 h-px bg-gold"
          initial={{ width: 0 }}
          animate={{ width: `calc((100% - 2.5rem) * ${progress})` }}
          transition={{ duration: reduced ? 0 : 0.6, ease: "easeInOut" }}
        />

        <ol className="relative grid grid-cols-4 gap-2">
          {STEPS.map((s, idx) => {
            const reached = idx <= current;
            const active = idx === current;
            const { Icon } = s;
            return (
              <li key={s.key} className="relative flex flex-col items-center gap-2 text-center">
                <motion.span
                  className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border ${
                    reached ? "border-gold bg-gold text-cocoa" : "border-edge bg-panel text-muted"
                  }`}
                  animate={
                    active && !reduced
                      ? { boxShadow: ["0 0 0 0 rgba(216,180,120,0.6)", "0 0 0 10px rgba(216,180,120,0)"] }
                      : undefined
                  }
                  transition={active ? { duration: 1.6, repeat: Infinity } : undefined}
                >
                  {reached && idx < current ? <Check size={14} /> : <Icon size={14} />}
                </motion.span>
                <div>
                  <p
                    className={`font-sans text-[11px] uppercase tracking-[0.2em] ${
                      reached ? "text-paper" : "text-muted"
                    }`}
                  >
                    {s.label}
                  </p>
                  <p className="mt-0.5 font-sans text-[10px] text-ember">
                    {s.caption}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="mt-6 text-center font-editorial text-sm italic text-muted">
        {status === "served"
          ? `Served · ${formatElapsed(stepElapsed)} ago. Enjoy the meal.`
          : `Step time: ${formatElapsed(stepElapsed)}.`}
      </p>
    </section>
  );
}

const useElapsed = (since: number): number => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return Math.max(0, now - since);
};

const formatElapsed = (ms: number): string => {
  const s = Math.floor(ms / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  if (m < 60) return rem === 0 ? `${m}m` : `${m}m ${rem}s`;
  const h = Math.floor(m / 60);
  const mr = m % 60;
  return `${h}h ${mr}m`;
};
