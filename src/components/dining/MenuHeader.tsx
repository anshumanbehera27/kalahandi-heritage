"use client";

import { motion } from "framer-motion";
import { Search, Bell } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { cn } from "@/lib/cn";
import { VegFilter, type VegFilterValue } from "./VegFilter";

export interface MenuHeaderProps {
  activeCategoryId: string;
  onCategoryClick: (id: string) => void;
  vegFilter: VegFilterValue;
  onVegFilterChange: (v: VegFilterValue) => void;
  onOpenSearch: () => void;
  tableId: string;
}

export function MenuHeader({
  activeCategoryId,
  onCategoryClick,
  vegFilter,
  onVegFilterChange,
  onOpenSearch,
  tableId,
}: MenuHeaderProps) {
  return (
    <div className="sticky top-[33px] z-40 border-b border-edge/70 bg-cocoa/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:px-10">
        <div className="hidden min-w-[120px] flex-col items-start sm:flex">
          <p className="font-sans text-[9px] uppercase tracking-[0.3em] text-gold">
            Dining
          </p>
          <p className="font-display text-base leading-tight text-paper">
            Table {tableId}
          </p>
        </div>

        <nav className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((c) => {
            const active = activeCategoryId === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onCategoryClick(c.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-3 py-1.5 font-sans text-[11px] uppercase tracking-[0.18em] transition-colors",
                  active ? "text-cocoa" : "text-muted hover:text-paper",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="menu-cat-pill"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative">{c.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <VegFilter value={vegFilter} onChange={onVegFilterChange} />
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search dishes"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-edge text-muted hover:border-gold hover:text-gold"
          >
            <Search size={14} />
          </button>
          <button
            type="button"
            disabled
            aria-label="Call waiter (Plan C)"
            title="Call waiter — reserved for Plan C"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-edge text-ember opacity-50"
          >
            <Bell size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
