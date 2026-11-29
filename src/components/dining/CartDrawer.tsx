"use client";

import { useEffect, useMemo, useState } from "react";
import { Drawer } from "vaul";
import { ShoppingBag, X, RotateCcw } from "lucide-react";
import { useDiningStore } from "@/lib/store/diningStore";
import { DISHES_BY_ID } from "@/data/menu";
import { formatPaise } from "@/lib/pricing";
import { CartLineRow } from "./CartLine";
import type { CartLine } from "@/types/dining";

const EMPTY_LINES: CartLine[] = [];

export interface CartDrawerProps {
  tableId: string;
  open: boolean;
  onClose: () => void;
  onPlaceOrder: () => void;
}

export function CartDrawer({
  tableId,
  open,
  onClose,
  onPlaceOrder,
}: CartDrawerProps) {
  const lines = useDiningStore((s) => s.carts[tableId] ?? EMPTY_LINES);
  const resetTable = useDiningStore((s) => s.resetTable);
  const [confirmReset, setConfirmReset] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  const totalPaise = useMemo(() => {
    let total = 0;
    for (const l of lines) {
      const dish = DISHES_BY_ID[l.dishId];
      if (!dish) continue;
      const unit =
        l.portion === "half" && typeof dish.halfPricePaise === "number"
          ? dish.halfPricePaise
          : dish.pricePaise;
      total += unit * l.quantity;
    }
    return total;
  }, [lines]);

  const itemCount = lines.reduce((s, l) => s + l.quantity, 0);
  const isEmpty = lines.length === 0;

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      window.setTimeout(() => setConfirmReset(false), 3000);
      return;
    }
    resetTable(tableId);
    setConfirmReset(false);
    onClose();
  };

  const body = (
    <>
      <header className="flex items-start justify-between gap-4 border-b border-edge/70 px-5 py-4">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
            Table {tableId} · cart
          </p>
          <h2 className="font-display text-xl text-paper">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-sans text-[10px] uppercase tracking-[0.2em] transition-colors ${
              confirmReset
                ? "border-rose-500/60 bg-rose-500/10 text-rose-300"
                : "border-edge text-muted hover:border-gold hover:text-gold"
            }`}
            aria-label="Reset this table"
          >
            <RotateCcw size={11} />
            {confirmReset ? "Confirm reset" : "Reset table"}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-sm border border-edge p-1.5 text-muted hover:border-gold hover:text-gold"
          >
            <X size={14} />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-5">
        {isEmpty ? (
          <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <ShoppingBag size={28} className="text-ember" />
            <p className="font-display text-xl text-paper">No dishes yet</p>
            <p className="font-sans text-sm text-muted">
              Tap <span className="text-gold">+</span> on any dish to begin.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-edge/60">
            {lines.map((l) => (
              <CartLineRow key={l.lineId} tableId={tableId} line={l} />
            ))}
          </ul>
        )}

        {!isEmpty && (
          <>
            {/* Plan B uplift chip + "great with your order" rail slots — empty in A4 */}
            {/* <UpliftChip tableId={tableId} /> */}
            {/* <GreatWithYourOrderRail tableId={tableId} /> */}

            <div className="mt-6 flex flex-col gap-2 border-t border-edge/60 pt-5 font-sans text-sm">
              <div className="flex items-center justify-between text-paper">
                <span>Subtotal</span>
                <span className="font-display text-lg text-gold">
                  {formatPaise(totalPaise)}
                </span>
              </div>
              <p className="font-sans text-[11px] text-muted">
                Taxes and service will be confirmed in production. No real
                orders are placed.
              </p>
            </div>
          </>
        )}
      </div>

      <footer className="sticky bottom-0 border-t border-edge/70 bg-panel/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md">
        <button
          type="button"
          onClick={onPlaceOrder}
          disabled={isEmpty}
          className="flex w-full items-center justify-between rounded-full bg-gold px-6 py-3.5 font-sans text-xs uppercase tracking-[0.2em] text-cocoa transition-opacity hover:bg-gold/90 disabled:opacity-50"
        >
          <span>Place demo order</span>
          <span className="font-display text-base">
            {formatPaise(totalPaise)}
          </span>
        </button>
      </footer>
    </>
  );

  return (
    <Drawer.Root
      open={open}
      onOpenChange={(v) => !v && onClose()}
      direction={isDesktop ? "right" : "bottom"}
    >
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-[70] bg-cocoa/70 backdrop-blur-sm" />
        <Drawer.Content
          className={
            isDesktop
              ? "fixed inset-y-0 right-0 z-[75] flex w-full max-w-md flex-col border-l border-edge bg-panel focus:outline-none"
              : "fixed inset-x-0 bottom-0 z-[75] mt-24 flex max-h-[92svh] flex-col rounded-t-2xl border-t border-edge bg-panel focus:outline-none"
          }
        >
          {!isDesktop && (
            <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-edge" />
          )}
          <Drawer.Title className="sr-only">Cart for Table {tableId}</Drawer.Title>
          <Drawer.Description className="sr-only">
            Review and edit the demo cart for this table.
          </Drawer.Description>
          {body}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
