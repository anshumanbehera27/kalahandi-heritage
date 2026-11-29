import Link from "next/link";
import { Suspense } from "react";
import { HandPlatter } from "lucide-react";

export const metadata = {
  title: "Table Assistant — Kalahandi Heritage",
};

export default function AssistantStub() {
  return (
    <Suspense>
      <main className="mx-auto flex min-h-[60svh] max-w-3xl flex-col items-start justify-center gap-6 px-6 py-24 lg:px-10">
        <p className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
          <HandPlatter size={12} /> Plan C · Reserved
        </p>
        <h1 className="font-display text-5xl text-paper">
          Digital Table Assistant
        </h1>
        <p className="max-w-lg font-editorial text-xl italic text-muted">
          Call-waiter, water, cutlery, bill, and the staff-side response panel
          land in Plan C. This route exists so the smart-dining link graph
          stays intact.
        </p>
        <Link
          href="/dining?table=05"
          className="rounded-full border border-gold bg-gold/10 px-5 py-2.5 font-sans text-xs uppercase tracking-[0.25em] text-gold hover:bg-gold/20"
        >
          ← Back to menu
        </Link>
      </main>
    </Suspense>
  );
}
