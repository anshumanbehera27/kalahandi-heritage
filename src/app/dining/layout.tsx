import type { ReactNode } from "react";
import { DemoStrip } from "@/components/dining/DemoStrip";
import { CrossTabSync } from "@/components/dining/CrossTabSync";
import { StorageWarning } from "@/components/dining/StorageWarning";

export default function DiningLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <DemoStrip />
      <StorageWarning />
      <CrossTabSync />
      {children}
    </div>
  );
}
