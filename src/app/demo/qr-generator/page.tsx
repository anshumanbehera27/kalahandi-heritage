import Link from "next/link";
import { NavBar } from "@/components/brand/NavBar";
import { BrandFooter } from "@/components/brand/BrandFooter";
import { OriginUrlInput } from "@/components/qr/OriginUrlInput";
import { QrGrid } from "@/components/qr/QrGrid";
import { TABLES } from "@/data/tables";

export const metadata = {
  title: "Table QR Generator — Kalahandi Heritage Demo",
  description:
    "Generate branded, scannable QR codes for the 15 demo tables. Download individually or as A4 6-up PDF.",
};

export default function QrGeneratorPage() {
  return (
    <>
      <NavBar />

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-16 lg:px-10">
        {/* Masthead */}
        <header className="flex flex-col gap-3 border-b border-edge pb-8">
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
            Step A3 · QR Generator
          </p>
          <h1 className="font-display text-[clamp(32px,5vw,56px)] leading-[1.02] text-paper">
            Table QR codes,
            <br />
            <span className="font-editorial italic text-gold">
              branded and ready to print.
            </span>
          </h1>
          <p className="max-w-2xl font-sans text-sm text-muted">
            Paste the public URL that your demo will be hosted at, then
            download branded cards for all {TABLES.length} tables. Cocoa modules
            on cream background with the Kalahandi logo overlaid in the centre
            — error correction ECC-H so the logo never breaks the scan.
          </p>
          <p className="max-w-2xl font-sans text-xs text-ember">
            Each code encodes <code className="text-gold">/dining?table=NN</code>. Invalid
            or unknown table IDs route to a recovery picker, not an arbitrary
            table. Demo data only — no real orders.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Link
              href="/dining?table=05"
              className="rounded-full border border-gold bg-gold/10 px-4 py-1.5 font-sans text-[10px] uppercase tracking-[0.25em] text-gold hover:bg-gold/20"
            >
              Open Smart Dining Demo
            </Link>
            <Link
              href="/menu"
              className="rounded-full border border-paper/30 px-4 py-1.5 font-sans text-[10px] uppercase tracking-[0.25em] text-paper hover:border-gold hover:text-gold"
            >
              Royal Menu
            </Link>
          </div>
        </header>

        <OriginUrlInput />
        <QrGrid />
      </main>

      <BrandFooter />
    </>
  );
}
