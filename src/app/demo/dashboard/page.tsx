import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { NavBar } from "@/components/brand/NavBar";
import { BrandFooter } from "@/components/brand/BrandFooter";

export const metadata = {
  title: "Staff Dashboard — Kalahandi Heritage Demo",
};

export default function DashboardStub() {
  return (
    <>
      <NavBar />
      <main className="mx-auto flex min-h-[60svh] max-w-5xl flex-col items-start justify-center gap-6 px-6 py-24 lg:px-10">
        <p className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
          <LayoutDashboard size={12} /> Plan C · Reserved
        </p>
        <h1 className="font-display text-5xl text-paper">
          Staff Dashboard
        </h1>
        <p className="max-w-xl font-editorial text-xl italic text-muted">
          The table grid, incoming orders panel, service-request queue, and
          demo analytics (submitted orders, add-on attachment rate, uplift
          summary) arrive in Plan C. The route exists today so the demo QR
          links and NavBar work end-to-end.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/demo/qr-generator"
            className="rounded-full border border-gold bg-gold/10 px-5 py-2.5 font-sans text-xs uppercase tracking-[0.25em] text-gold hover:bg-gold/20"
          >
            QR generator
          </Link>
          <Link
            href="/dining?table=05"
            className="rounded-full border border-paper/30 px-5 py-2.5 font-sans text-xs uppercase tracking-[0.25em] text-paper hover:border-gold hover:text-gold"
          >
            Guest view
          </Link>
        </div>
      </main>
      <BrandFooter />
    </>
  );
}
