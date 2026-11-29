"use client";

import { useEffect } from "react";
import { DEMO_SPEED_SECONDS, useDiningStore } from "@/lib/store/diningStore";

export function useOrderAutoAdvance(tableId: string, orderId: string) {
  const demoSpeed = useDiningStore((s) => s.demoSpeed);
  const autoAdvance = useDiningStore((s) => s.autoAdvance);
  const order = useDiningStore((s) =>
    (s.orders[tableId] ?? []).find((o) => o.id === orderId),
  );
  const advance = useDiningStore((s) => s.advanceOrderStatus);

  useEffect(() => {
    if (!autoAdvance || !order) return;
    if (order.status === "served") return;

    const stepSeconds = DEMO_SPEED_SECONDS[demoSpeed];
    const now = Date.now();
    const elapsed = now - order.statusUpdatedAt;
    const remainingMs = Math.max(0, stepSeconds * 1000 - elapsed);
    const delay = Math.max(250, remainingMs);

    const id = window.setTimeout(() => advance(tableId, orderId), delay);
    return () => window.clearTimeout(id);
  }, [autoAdvance, order?.status, order?.statusUpdatedAt, demoSpeed, tableId, orderId, advance, order]);
}
