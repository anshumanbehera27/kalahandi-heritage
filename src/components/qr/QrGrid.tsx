"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { useDiningStore } from "@/lib/store/diningStore";
import { TABLES, resolveTable } from "@/data/tables";
import { buildTableUrl } from "@/lib/tableUrl";
import { TableCardControls } from "./TableCardControls";
import { downloadAllCardsPdf } from "./pdf-actions";

export function QrGrid() {
  const originUrl = useDiningStore((s) => s.originUrl);
  const overrides = useDiningStore((s) => s.tableOverrides);
  const [busy, setBusy] = useState(false);

  const canExport = Boolean(originUrl);

  const exportAll = async () => {
    if (!originUrl) return;
    setBusy(true);
    try {
      const entries = TABLES.map((t) => {
        const resolved = resolveTable(t, overrides[t.id]);
        return { table: resolved, url: buildTableUrl(originUrl, t.id) };
      });
      await downloadAllCardsPdf({ entries });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-2 rounded-sm border border-edge bg-panel p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
            Bulk export
          </p>
          <p className="mt-1 font-sans text-sm text-paper">
            All 15 tables — A4, six cards per page.
          </p>
          {!canExport && (
            <p className="mt-1 font-sans text-xs text-ember">
              Set the demo origin URL above first.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={exportAll}
          disabled={!canExport || busy}
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-gold bg-gold px-5 py-2.5 font-sans text-xs uppercase tracking-[0.25em] text-cocoa transition-opacity hover:bg-gold/90 disabled:opacity-50"
        >
          {busy ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Download size={14} />
          )}
          {busy ? "Generating PDF…" : "Download A4 · 6-up"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {TABLES.map((t) => (
          <TableCardControls key={t.id} table={t} origin={originUrl} />
        ))}
      </div>
    </section>
  );
}
