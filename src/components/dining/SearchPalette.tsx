"use client";

import { useEffect, useMemo, useState } from "react";
import { Command } from "cmdk";
import { Search, X } from "lucide-react";
import { DISHES } from "@/data/menu";
import { CATEGORIES } from "@/data/categories";
import { formatPaise } from "@/lib/pricing";
import { HeritageSignatureBadge } from "./HeritageSignatureBadge";

export interface SearchPaletteProps {
  open: boolean;
  onClose: () => void;
  onPickDish: (dishId: string) => void;
}

export function SearchPalette({ open, onClose, onPickDish }: SearchPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- clear query when palette closes
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const groups = useMemo(() => {
    return CATEGORIES.map((c) => ({
      category: c,
      dishes: DISHES.filter((d) => d.categoryId === c.id),
    }));
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-hidden bg-cocoa/70 p-4 backdrop-blur-sm sm:pt-24"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-sm border border-edge bg-panel shadow-[0_30px_90px_-40px_rgba(0,0,0,0.9)]"
      >
        <Command label="Search dishes" className="flex flex-col">
          <div className="flex items-center gap-2 border-b border-edge/60 px-4">
            <Search size={14} className="text-gold" />
            <Command.Input
              autoFocus
              value={query}
              onValueChange={setQuery}
              placeholder="Search dishes, categories…"
              className="flex-1 bg-transparent py-3.5 font-sans text-sm text-paper placeholder:text-muted/70 focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="rounded-sm border border-edge px-2 py-1 font-sans text-[10px] uppercase tracking-[0.2em] text-muted hover:border-gold hover:text-gold"
            >
              <X size={12} />
            </button>
          </div>
          <Command.List className="max-h-[60vh] overflow-y-auto p-2">
            <Command.Empty className="px-3 py-6 text-center font-sans text-sm text-muted">
              No dishes match &ldquo;{query}&rdquo;.
            </Command.Empty>
            {groups.map((g) => (
              <Command.Group
                key={g.category.id}
                heading={g.category.name}
                className="font-sans text-[9px] uppercase tracking-[0.3em] text-gold [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1"
              >
                {g.dishes.map((d) => (
                  <Command.Item
                    key={d.id}
                    value={`${d.name} ${d.id} ${g.category.name}`}
                    onSelect={() => {
                      onPickDish(d.id);
                      onClose();
                    }}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-sm px-2 py-2 font-sans text-sm text-paper data-[selected=true]:bg-gold/15 data-[selected=true]:text-gold"
                  >
                    <div className="flex items-center gap-2">
                      <span>{d.name}</span>
                      {d.chefSignature && <HeritageSignatureBadge />}
                    </div>
                    <span className="font-display text-sm text-gold">
                      {formatPaise(d.pricePaise)}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
