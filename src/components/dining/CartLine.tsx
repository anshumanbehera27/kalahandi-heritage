"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartLine as CartLineType } from "@/types/dining";
import { DISHES_BY_ID } from "@/data/menu";
import { img } from "@/data/imageMap";
import { formatPaise } from "@/lib/pricing";
import { useDiningStore } from "@/lib/store/diningStore";
import { DietaryDot } from "./DietaryDot";

export interface CartLineProps {
  tableId: string;
  line: CartLineType;
}

export function CartLineRow({ tableId, line }: CartLineProps) {
  const incrementQty = useDiningStore((s) => s.incrementQty);
  const decrementQty = useDiningStore((s) => s.decrementQty);
  const removeLine = useDiningStore((s) => s.removeLine);

  const dish = DISHES_BY_ID[line.dishId];
  if (!dish) return null;

  const unitPrice =
    line.portion === "half" && typeof dish.halfPricePaise === "number"
      ? dish.halfPricePaise
      : dish.pricePaise;
  const lineTotal = unitPrice * line.quantity;
  const isRecommendation = line.source === "recommendation";

  return (
    <li
      className={`grid grid-cols-[48px_1fr_auto] gap-3 py-3 ${
        isRecommendation ? "border-l-2 border-gold pl-2" : ""
      }`}
    >
      <div className="relative h-12 w-12 overflow-hidden rounded-sm border border-edge/60">
        <Image
          src={img(dish.imageKey)}
          alt=""
          fill
          sizes="48px"
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex items-center gap-2">
          <DietaryDot type={dish.dietary} />
          <h4 className="truncate font-display text-base text-paper">
            {dish.name}
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-2 font-sans text-[11px] text-muted">
          <span className="rounded-full border border-edge px-2 py-0.5 uppercase tracking-[0.15em]">
            {line.portion === "half" ? "Half" : "Full"}
          </span>
          {line.note && (
            <span className="truncate italic">&ldquo;{line.note}&rdquo;</span>
          )}
          {isRecommendation && (
            <span className="rounded-full border border-gold/60 bg-gold/15 px-2 py-0.5 uppercase tracking-[0.15em] text-gold">
              Pairing
            </span>
          )}
        </div>
        <p className="font-sans text-xs text-muted">
          {formatPaise(unitPrice)} × {line.quantity}
        </p>
      </div>

      <div className="flex flex-col items-end gap-2">
        <p className="font-display text-base text-gold">
          {formatPaise(lineTotal)}
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => decrementQty(tableId, line.lineId)}
            aria-label="Decrease"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-edge text-muted hover:border-gold hover:text-gold"
          >
            <Minus size={12} />
          </button>
          <span className="min-w-6 text-center font-display text-sm text-paper tabular-nums">
            {line.quantity}
          </span>
          <button
            type="button"
            onClick={() => incrementQty(tableId, line.lineId)}
            aria-label="Increase"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-edge text-muted hover:border-gold hover:text-gold"
          >
            <Plus size={12} />
          </button>
          <button
            type="button"
            onClick={() => removeLine(tableId, line.lineId)}
            aria-label="Remove line"
            className="ml-1 flex h-7 w-7 items-center justify-center rounded-full border border-edge text-ember hover:border-rose-500/70 hover:text-rose-400"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>
    </li>
  );
}
