"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useDiningStore } from "@/lib/store/diningStore";
import { DISHES_BY_ID } from "@/data/menu";
import { formatPaise } from "@/lib/pricing";
import type { CartLine } from "@/types/dining";

const EMPTY_LINES: CartLine[] = [];

export interface CartPillProps {
  tableId: string;
  onOpen: () => void;
}

export function CartPill({ tableId, onOpen }: CartPillProps) {
  const lines = useDiningStore((s) => s.carts[tableId] ?? EMPTY_LINES);

  const { itemCount, totalPaise } = useMemo(() => {
    let count = 0;
    let total = 0;
    for (const l of lines) {
      const dish = DISHES_BY_ID[l.dishId];
      if (!dish) continue;
      count += l.quantity;
      const unit =
        l.portion === "half" && typeof dish.halfPricePaise === "number"
          ? dish.halfPricePaise
          : dish.pricePaise;
      total += unit * l.quantity;
    }
    return { itemCount: count, totalPaise: total };
  }, [lines]);

  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = typeof window !== "undefined" ? window.scrollY : 0;
    const onScroll = () => {
      const now = window.scrollY;
      const dy = now - last;
      if (Math.abs(dy) > 10) {
        setHidden(dy > 0 && now > 180);
        last = now;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {itemCount > 0 && (
        <motion.div
          key="cart-pill"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: hidden ? 0 : 1, y: hidden ? 24 : 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 420, damping: 32 }}
          className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0"
        >
          <button
            type="button"
            onClick={onOpen}
            className="group flex items-center gap-3 rounded-full border border-gold bg-gold px-5 py-3 font-sans text-sm text-cocoa shadow-[0_18px_40px_-14px_rgba(216,180,120,0.6)] transition-all hover:shadow-[0_18px_50px_-14px_rgba(216,180,120,0.85)]"
          >
            <ShoppingBag size={16} />
            <motion.span
              key={itemCount}
              initial={{ y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.18 }}
              className="font-sans text-xs uppercase tracking-[0.18em]"
            >
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </motion.span>
            <span className="h-4 w-px bg-cocoa/30" />
            <motion.span
              key={totalPaise}
              initial={{ y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.18 }}
              className="font-display text-base tabular-nums"
            >
              {formatPaise(totalPaise)}
            </motion.span>
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] opacity-70">
              Review
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
