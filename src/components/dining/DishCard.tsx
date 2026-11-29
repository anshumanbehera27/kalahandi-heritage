"use client";

import Image from "next/image";
import { useMemo } from "react";
import type { Dish } from "@/data/menu";
import { hasPortions } from "@/data/menu";
import { img } from "@/data/imageMap";
import { formatPaise } from "@/lib/pricing";
import { useDiningStore } from "@/lib/store/diningStore";
import { DishStepper } from "./DishStepper";
import { DietaryDot } from "./DietaryDot";
import { HeritageSignatureBadge } from "./HeritageSignatureBadge";
import type { CartLine } from "@/types/dining";

const EMPTY_LINES: CartLine[] = [];

export interface DishCardProps {
  dish: Dish;
  tableId: string;
  blurb?: string;
  onOpenSheet: (dishId: string) => void;
}

export function DishCard({ dish, tableId, blurb, onOpenSheet }: DishCardProps) {
  const lines = useDiningStore((s) => s.carts[tableId] ?? EMPTY_LINES);
  const addToCart = useDiningStore((s) => s.addToCart);
  const incrementQty = useDiningStore((s) => s.incrementQty);
  const decrementQty = useDiningStore((s) => s.decrementQty);

  const linesForDish = useMemo(
    () => lines.filter((l) => l.dishId === dish.id),
    [lines, dish.id],
  );
  const totalQty = linesForDish.reduce((s, l) => s + l.quantity, 0);
  const primaryLine = linesForDish[0];

  const needsSheet = hasPortions(dish);

  const handleAdd = () => {
    if (needsSheet) {
      onOpenSheet(dish.id);
      return;
    }
    addToCart(tableId, dish.id, "full", 1, "", "menu");
  };

  const handleIncrement = () => {
    if (needsSheet) {
      onOpenSheet(dish.id);
      return;
    }
    if (primaryLine) incrementQty(tableId, primaryLine.lineId);
    else addToCart(tableId, dish.id, "full", 1, "", "menu");
  };

  const handleDecrement = () => {
    if (!primaryLine) return;
    decrementQty(tableId, primaryLine.lineId);
  };

  const basePrice = needsSheet
    ? dish.halfPricePaise ?? dish.pricePaise
    : dish.pricePaise;
  const priceLabel = needsSheet
    ? `from ${formatPaise(basePrice)}`
    : formatPaise(dish.pricePaise);

  return (
    <article
      id={`dish-${dish.id}`}
      className="group relative flex flex-col gap-4 overflow-hidden rounded-sm border border-edge bg-panel p-5 transition-colors hover:border-gold/50 scroll-mt-32"
    >
      {/* Top row: editorial name + diet dot */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex items-center gap-2">
            <DietaryDot type={dish.dietary} />
            {dish.chefSignature && <HeritageSignatureBadge />}
          </div>
          <h3 className="font-display text-xl leading-tight text-paper">
            {dish.name}
          </h3>
          {blurb && (
            <p className="font-editorial text-sm italic text-muted line-clamp-2">
              {blurb}
            </p>
          )}
        </div>

        {/* Small imprint photo (hybrid Q3 decision) */}
        <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-sm border border-edge/60">
          <Image
            src={img(dish.imageKey)}
            alt=""
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Bottom row: price + stepper */}
      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-col">
          <p className="font-display text-lg text-gold">{priceLabel}</p>
          {needsSheet && (
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted">
              Half or Full · customise
            </p>
          )}
        </div>
        <DishStepper
          quantity={totalQty}
          onAdd={handleAdd}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
        />
      </div>
    </article>
  );
}
