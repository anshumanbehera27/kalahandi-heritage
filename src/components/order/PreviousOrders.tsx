"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { DemoOrder, OrderStatus } from "@/types/dining";
import { useDiningStore } from "@/lib/store/diningStore";
import { formatPaise } from "@/lib/pricing";

const EMPTY_ORDERS: DemoOrder[] = [];

export interface PreviousOrdersProps {
  tableId: string;
  currentOrderId: string;
}

const STATUS_LABEL: Record<OrderStatus, string> = {
  received: "Received",
  preparing: "Preparing",
  ready: "Ready",
  served: "Served",
};

const STATUS_TONE: Record<OrderStatus, string> = {
  received: "border-edge text-muted",
  preparing: "border-gold/70 bg-gold/15 text-gold",
  ready: "border-emerald-500/60 bg-emerald-500/10 text-emerald-300",
  served: "border-emerald-500/60 bg-emerald-500/15 text-emerald-200",
};

export function PreviousOrders({ tableId, currentOrderId }: PreviousOrdersProps) {
  const orders = useDiningStore((s) => s.orders[tableId] ?? EMPTY_ORDERS);

  const others = useMemo(
    () =>
      orders
        .filter((o) => o.id !== currentOrderId)
        .slice()
        .reverse(),
    [orders, currentOrderId],
  );

  const cumulativePaise = useMemo(
    () => orders.reduce((sum, o) => sum + o.totalPaise, 0),
    [orders],
  );

  const itemCount = orders.reduce(
    (sum, o) => sum + o.lines.reduce((s, l) => s + l.quantity, 0),
    0,
  );

  return (
    <section className="rounded-sm border border-edge bg-panel p-6">
      <div className="flex items-start justify-between gap-4 border-b border-edge/60 pb-4">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
            Table {tableId} · running bill
          </p>
          <h3 className="mt-1 font-display text-2xl text-paper">
            {formatPaise(cumulativePaise)}
          </h3>
          <p className="font-sans text-xs text-muted">
            {orders.length} {orders.length === 1 ? "order" : "orders"} ·{" "}
            {itemCount} items
          </p>
        </div>
        <Link
          href={`/dining?table=${tableId}`}
          className="shrink-0 rounded-full border border-gold bg-gold/10 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.25em] text-gold hover:bg-gold/20"
        >
          Add more dishes
        </Link>
      </div>

      {others.length === 0 ? (
        <p className="pt-4 font-editorial text-sm italic text-muted">
          First order for this table. Add another anytime — previous orders
          stay on the bill.
        </p>
      ) : (
        <ul className="divide-y divide-edge/50 pt-2">
          {others.map((o) => (
            <li
              key={o.id}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div className="min-w-0">
                <p className="truncate font-display text-sm text-paper">
                  {o.id}
                </p>
                <p className="font-sans text-[11px] text-muted">
                  {o.lines.reduce((s, l) => s + l.quantity, 0)} items ·{" "}
                  {new Date(o.placedAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full border px-2 py-0.5 font-sans text-[10px] uppercase tracking-[0.2em] ${STATUS_TONE[o.status]}`}
                >
                  {STATUS_LABEL[o.status]}
                </span>
                <Link
                  href={`/dining/order/${o.id}?table=${tableId}`}
                  className="font-sans text-sm text-gold hover:underline"
                >
                  {formatPaise(o.totalPaise)}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
