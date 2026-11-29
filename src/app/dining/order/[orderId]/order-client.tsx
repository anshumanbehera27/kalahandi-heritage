"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useDiningStore } from "@/lib/store/diningStore";
import { isValidTableId } from "@/data/tables";
import type { DemoOrder } from "@/types/dining";
import { TableGate } from "@/components/dining/TableGate";
import { ConfirmationFlip } from "@/components/order/ConfirmationFlip";
import { OrderTracker } from "@/components/order/OrderTracker";
import { PreviousOrders } from "@/components/order/PreviousOrders";
import { FeedbackPrompt } from "@/components/order/FeedbackPrompt";
import { DemoSpeedControls } from "@/components/order/DemoSpeedControls";

const EMPTY_ORDERS: DemoOrder[] = [];

export interface OrderClientProps {
  orderId: string;
}

export function OrderClient({ orderId }: OrderClientProps) {
  const params = useSearchParams();
  const tableParam = params.get("table");
  const [hydrated, setHydrated] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- SSR-safe hydration guard
  useEffect(() => setHydrated(true), []);

  if (!isValidTableId(tableParam)) {
    return <TableGate attemptedId={tableParam} />;
  }

  return <OrderBody orderId={orderId} tableId={tableParam} hydrated={hydrated} />;
}

function OrderBody({
  orderId,
  tableId,
  hydrated,
}: {
  orderId: string;
  tableId: string;
  hydrated: boolean;
}) {
  const orders = useDiningStore((s) => s.orders[tableId] ?? EMPTY_ORDERS);
  const order = useMemo(
    () => orders.find((o) => o.id === orderId),
    [orders, orderId],
  );

  if (!hydrated) {
    return (
      <main className="mx-auto flex max-w-xl flex-col items-start gap-3 px-6 py-24">
        <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
          Loading demo order…
        </p>
        <h1 className="font-display text-3xl text-paper">
          Restoring Order {orderId}
        </h1>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="mx-auto flex max-w-xl flex-col items-start gap-5 px-6 py-24">
        <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
          Order not found
        </p>
        <h1 className="font-display text-3xl text-paper">
          {orderId} isn’t on Table {tableId}
        </h1>
        <p className="font-editorial text-base italic text-muted">
          Orders live in this browser only — they don’t transfer between
          devices. Start a new one from the menu.
        </p>
        <Link
          href={`/dining?table=${tableId}`}
          className="rounded-full border border-gold bg-gold/10 px-4 py-2 font-sans text-xs uppercase tracking-[0.25em] text-gold hover:bg-gold/20"
        >
          Back to menu
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-10 lg:px-8 lg:py-16">
      <div className="flex items-center justify-between">
        <Link
          href={`/dining?table=${tableId}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-edge px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.25em] text-muted hover:border-gold hover:text-gold"
        >
          <ArrowLeft size={12} /> Back to menu
        </Link>
      </div>

      <ConfirmationFlip order={order} />

      <OrderTracker
        status={order.status}
        placedAt={order.placedAt}
        statusUpdatedAt={order.statusUpdatedAt}
      />

      <FeedbackPrompt order={order} />

      <PreviousOrders tableId={tableId} currentOrderId={orderId} />

      <DemoSpeedControls tableId={tableId} orderId={orderId} />
    </main>
  );
}
