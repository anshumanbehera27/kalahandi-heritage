"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { TABLES } from "@/data/tables";

export interface TableGateProps {
  attemptedId?: string | null;
}

export function TableGate({ attemptedId }: TableGateProps) {
  const headline = attemptedId
    ? `Table ${attemptedId} isn’t in the seed`
    : "No table selected";
  const body = attemptedId
    ? "This QR points at an unknown table. Pick a seeded table to continue the demo."
    : "Add ?table=NN to the URL, or choose a table below.";

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-24 lg:px-10">
      <div className="flex flex-col gap-3 rounded-sm border border-gold/40 bg-gold/5 p-6">
        <p className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
          <AlertTriangle size={12} /> Recovery
        </p>
        <h1 className="font-display text-3xl text-paper">{headline}</h1>
        <p className="font-editorial text-lg italic text-muted">{body}</p>
      </div>

      <section>
        <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
          Pick a seeded table
        </p>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {TABLES.map((t) => (
            <li key={t.id}>
              <Link
                href={`/dining?table=${t.id}`}
                className="group flex flex-col items-start gap-1 rounded-sm border border-edge bg-panel p-3 transition-colors hover:border-gold"
              >
                <span className="font-display text-xl text-paper group-hover:text-gold">
                  Table {t.id}
                </span>
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted">
                  {t.zone} · {t.capacity} seats
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="font-sans text-xs text-ember">
        Tip for the walkthrough: Table 05 (Main zone) is the primary demo
        table.
      </p>
    </main>
  );
}
