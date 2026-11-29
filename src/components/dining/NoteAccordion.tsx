"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/cn";

const SUGGESTIONS = [
  "Less spicy",
  "No onion",
  "Extra crispy",
  "Jain style",
  "Mild",
];

export interface NoteAccordionProps {
  value: string;
  onChange: (next: string) => void;
}

export function NoteAccordion({ value, onChange }: NoteAccordionProps) {
  const [open, setOpen] = useState(value.length > 0);

  const toggleChip = (chip: string) => {
    const existing = value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const has = existing.includes(chip);
    const next = has
      ? existing.filter((s) => s !== chip)
      : [...existing, chip];
    onChange(next.join(", "));
  };

  return (
    <div className="flex flex-col gap-2 border-t border-edge/60 pt-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-between font-sans text-[10px] uppercase tracking-[0.3em] text-gold"
        aria-expanded={open}
      >
        <span>Add a note for the kitchen (optional)</span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((chip) => {
                  const selected = value.split(",").map((s) => s.trim()).includes(chip);
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => toggleChip(chip)}
                      className={cn(
                        "rounded-full border px-3 py-1 font-sans text-[11px] transition-colors",
                        selected
                          ? "border-gold bg-gold/15 text-gold"
                          : "border-edge text-muted hover:border-gold/60 hover:text-paper",
                      )}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
              <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="e.g. less spicy, extra lemon"
                rows={2}
                className="w-full resize-none rounded-sm border border-edge bg-cocoa px-3 py-2 font-sans text-sm text-paper outline-none focus:border-gold"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
