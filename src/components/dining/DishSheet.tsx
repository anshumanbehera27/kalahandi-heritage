"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Drawer } from "vaul";
import { Minus, Plus } from "lucide-react";
import { DISHES_BY_ID, hasPortions } from "@/data/menu";
import { img } from "@/data/imageMap";
import { formatPaise } from "@/lib/pricing";
import { useDiningStore } from "@/lib/store/diningStore";
import type { Portion } from "@/types/dining";
import { PortionSelector } from "./PortionSelector";
import { NoteAccordion } from "./NoteAccordion";
import { HeritageSignatureBadge } from "./HeritageSignatureBadge";
import { DietaryDot } from "./DietaryDot";

export interface DishSheetProps {
  tableId: string;
  dishId: string | null;
  onClose: () => void;
  onAdded?: () => void;
}

export function DishSheet({ tableId, dishId, onClose, onAdded }: DishSheetProps) {
  const addToCart = useDiningStore((s) => s.addToCart);

  const dish = dishId ? DISHES_BY_ID[dishId] : null;
  const supportsPortion = dish ? hasPortions(dish) : false;

  const [portion, setPortion] = useState<Portion>(
    supportsPortion ? "half" : "full",
  );
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (dish) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset form state when active dish changes
      setPortion(hasPortions(dish) ? "half" : "full");
      setQuantity(1);
      setNote("");
    }
  }, [dishId, dish]);

  if (!dish) return null;

  const unitPrice =
    portion === "half" && typeof dish.halfPricePaise === "number"
      ? dish.halfPricePaise
      : dish.pricePaise;
  const lineTotal = unitPrice * quantity;

  const handleConfirm = () => {
    addToCart(tableId, dish.id, portion, quantity, note.trim(), "menu");
    onAdded?.();
    onClose();
  };

  return (
    <Drawer.Root
      open={dishId !== null}
      onOpenChange={(open) => !open && onClose()}
    >
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-[70] bg-cocoa/70 backdrop-blur-sm" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-[75] mt-24 flex max-h-[92svh] flex-col rounded-t-2xl border-t border-edge bg-panel focus:outline-none">
          <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-edge" />

          <div className="flex-1 overflow-y-auto">
            {/* Hero image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={img(dish.imageKey)}
                alt=""
                fill
                sizes="(min-width: 640px) 560px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent" />
            </div>

            <div className="flex flex-col gap-4 p-6">
              <Drawer.Title asChild>
                <h2 className="font-display text-3xl leading-tight text-paper">
                  {dish.name}
                </h2>
              </Drawer.Title>
              <Drawer.Description asChild>
                <div className="flex flex-wrap items-center gap-2">
                  <DietaryDot type={dish.dietary} />
                  <span className="font-sans text-xs text-muted">
                    {dish.dietary === "veg" ? "Vegetarian" : "Non-vegetarian"}
                  </span>
                  {dish.chefSignature && <HeritageSignatureBadge />}
                </div>
              </Drawer.Description>

              {supportsPortion && (
                <PortionSelector
                  value={portion}
                  onChange={setPortion}
                  halfPricePaise={dish.halfPricePaise ?? dish.pricePaise}
                  fullPricePaise={dish.pricePaise}
                />
              )}

              <NoteAccordion value={note} onChange={setNote} />

              <div className="flex items-center justify-between gap-4">
                <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
                  Quantity
                </p>
                <div className="flex items-center gap-2 rounded-full border border-edge bg-cocoa px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-7 w-7 items-center justify-center rounded-full text-muted hover:text-paper"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="min-w-6 text-center font-display text-lg text-paper tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-7 w-7 items-center justify-center rounded-full text-muted hover:text-paper"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Plan B pairing slot — intentionally empty in A4 */}
              {/* <PairingStrip dishId={dish.id} /> */}
            </div>
          </div>

          {/* Sticky CTA */}
          <div className="sticky bottom-0 border-t border-edge/70 bg-panel/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md">
            <button
              type="button"
              onClick={handleConfirm}
              className="flex w-full items-center justify-between rounded-full bg-gold px-6 py-3.5 font-sans text-xs uppercase tracking-[0.2em] text-cocoa hover:bg-gold/90"
            >
              <span>
                Add {quantity} × {dish.name}
                {supportsPortion ? (
                  <span className="opacity-70"> · {portion === "half" ? "Half" : "Full"}</span>
                ) : null}
              </span>
              <span className="font-display text-base">
                {formatPaise(lineTotal)}
              </span>
            </button>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
