import { Info } from "lucide-react";

export function DemoStrip() {
  return (
    <div className="sticky top-0 z-50 border-b border-gold/30 bg-gold/10 px-4 py-1.5 backdrop-blur-sm">
      <p className="mx-auto flex max-w-7xl items-center justify-center gap-2 font-sans text-[10px] uppercase tracking-[0.25em] text-gold">
        <Info size={11} />
        Demo experience · No real orders are placed
      </p>
    </div>
  );
}
