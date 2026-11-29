import { Suspense } from "react";
import { DiningClient } from "./dining-client";

export const metadata = {
  title: "Smart Dining Demo — The Kalahandi Heritage",
};

export default function DiningPage() {
  return (
    <Suspense>
      <DiningClient />
    </Suspense>
  );
}
