import { Suspense } from "react";
import type { Metadata } from "next";
import { OrderClient } from "./order-client";

export const metadata: Metadata = {
  title: "Order placed — Kalahandi Heritage",
};

export const instant = false;

export default async function OrderPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  return (
    <Suspense>
      <OrderClient orderId={orderId} />
    </Suspense>
  );
}
