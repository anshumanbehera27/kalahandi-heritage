"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export interface DishStepperProps {
  quantity: number;
  onAdd: () => void;
  onIncrement: () => void;
  onDecrement: () => void;
  label?: string;
}

export function DishStepper({
  quantity,
  onAdd,
  onIncrement,
  onDecrement,
  label = "Add to table",
}: DishStepperProps) {
  const isEmpty = quantity <= 0;

  return (
    <div className="relative">
      <AnimatePresence mode="popLayout" initial={false}>
        {isEmpty ? (
          <motion.button
            key="plus"
            layoutId="dish-stepper"
            type="button"
            onClick={onAdd}
            aria-label={label}
            className="flex h-10 items-center gap-1.5 rounded-full border border-gold bg-gold/15 px-4 font-sans text-xs uppercase tracking-[0.18em] text-gold hover:bg-gold/25"
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
          >
            <Plus size={14} /> Add
          </motion.button>
        ) : (
          <motion.div
            key="stepper"
            layoutId="dish-stepper"
            className="flex h-10 items-center gap-2 rounded-full border border-gold bg-gold px-1 font-sans text-sm text-cocoa shadow-sm"
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
          >
            <button
              type="button"
              onClick={onDecrement}
              aria-label="Decrease"
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-cocoa/10"
            >
              <Minus size={14} />
            </button>
            <motion.span
              key={quantity}
              initial={{ y: -6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.18 }}
              className="min-w-6 text-center font-display text-base tabular-nums"
            >
              {quantity}
            </motion.span>
            <button
              type="button"
              onClick={onIncrement}
              aria-label="Increase"
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-cocoa/10"
            >
              <Plus size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
