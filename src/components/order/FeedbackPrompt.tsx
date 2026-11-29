"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import { useDiningStore } from "@/lib/store/diningStore";
import type { DemoOrder } from "@/types/dining";
import { cn } from "@/lib/cn";

export interface FeedbackPromptProps {
  order: DemoOrder;
}

export function FeedbackPrompt({ order }: FeedbackPromptProps) {
  const setFeedback = useDiningStore((s) => s.setOrderFeedback);
  const [stars, setStars] = useState(order.feedback?.stars ?? 0);
  const [hover, setHover] = useState(0);
  const [note, setNote] = useState(order.feedback?.note ?? "");
  const [submitted, setSubmitted] = useState(Boolean(order.feedback));

  if (order.status !== "served") return null;

  const handleSubmit = () => {
    if (stars === 0) return;
    setFeedback(order.tableId, order.id, stars, note.trim() || undefined);
    setSubmitted(true);
  };

  return (
    <section className="relative overflow-hidden rounded-sm border border-gold/60 bg-gradient-to-br from-panel to-cocoa p-6">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(216,180,120,0.18), transparent 70%)",
        }}
      />
      <div className="relative">
        <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
          Served · we hope it was wonderful
        </p>
        <h3 className="mt-2 font-display text-2xl text-paper">
          How was Order {order.id}?
        </h3>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-4 flex items-center gap-3"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < stars ? "fill-gold text-gold" : "text-ember"}
                  />
                ))}
              </div>
              <p className="font-editorial text-sm italic text-muted">
                Thank you — your feedback was recorded for the demo.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 flex flex-col gap-4"
            >
              <div className="flex items-center gap-2">
                {Array.from({ length: 5 }).map((_, i) => {
                  const n = i + 1;
                  const active = (hover || stars) >= n;
                  return (
                    <button
                      key={n}
                      type="button"
                      onMouseEnter={() => setHover(n)}
                      onMouseLeave={() => setHover(0)}
                      onClick={() => setStars(n)}
                      aria-label={`${n} star${n === 1 ? "" : "s"}`}
                      className={cn(
                        "p-1 transition-transform hover:scale-110",
                        active ? "text-gold" : "text-ember",
                      )}
                    >
                      <Star size={24} className={active ? "fill-gold" : ""} />
                    </button>
                  );
                })}
              </div>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                placeholder="Optional note (e.g. the biryani was perfect)…"
                className="w-full resize-none rounded-sm border border-edge bg-cocoa px-3 py-2 font-sans text-sm text-paper outline-none focus:border-gold"
              />
              <button
                type="button"
                onClick={handleSubmit}
                disabled={stars === 0}
                className="self-start rounded-full border border-gold bg-gold px-5 py-2 font-sans text-xs uppercase tracking-[0.25em] text-cocoa hover:bg-gold/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Submit feedback
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
