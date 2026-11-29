"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import { isStorageAvailable } from "@/lib/storage";

export function StorageWarning() {
  const [available, setAvailable] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- SSR-safe client-only probe
    setAvailable(isStorageAvailable());
  }, []);

  if (available || dismissed) return null;

  return (
    <div
      role="alert"
      className="sticky top-[33px] z-40 flex items-start gap-3 border-b border-rose-500/50 bg-rose-500/10 px-4 py-2.5"
    >
      <AlertTriangle size={14} className="mt-0.5 shrink-0 text-rose-300" />
      <div className="flex-1 font-sans text-xs text-rose-100">
        Your browser is blocking local storage. Cart and orders will reset on
        reload. Enable storage for this site to keep state between pages.
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        className="rounded-sm p-1 text-rose-200 hover:text-rose-100"
      >
        <X size={12} />
      </button>
    </div>
  );
}
