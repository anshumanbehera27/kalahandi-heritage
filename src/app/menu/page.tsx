import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { NavBar } from "@/components/brand/NavBar";
import { BrandFooter } from "@/components/brand/BrandFooter";
import { CATEGORIES } from "@/data/categories";
import { DISHES, dishesInCategory } from "@/data/menu";
import { HeritageSignatureBadge } from "@/components/dining/HeritageSignatureBadge";
import { formatPaise } from "@/lib/pricing";
import { img } from "@/data/imageMap";
import { PRIMARY_DEMO_TABLE_ID } from "@/data/tables";

export const metadata: Metadata = {
  title: "Royal Menu — The Kalahandi Heritage",
  description:
    "Explore the real menu of The Kalahandi Heritage — 17 signature dishes across six heritage categories.",
};

export default function MenuPage() {
  const total = DISHES.length;
  const signatureCount = DISHES.filter((d) => d.chefSignature).length;

  return (
    <>
      <NavBar />

      <main className="flex flex-col">
        {/* Masthead */}
        <section className="relative overflow-hidden border-b border-edge bg-cocoa py-24">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[40vh] bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(216,180,120,0.25)_0%,rgba(25,23,16,0)_70%)]" />
          <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
            <p className="font-sans text-[10px] uppercase tracking-[0.42em] text-gold">
              Royal Menu · 2026
            </p>
            <h1 className="mt-5 font-display text-[clamp(40px,6vw,78px)] leading-[0.95] text-paper">
              A Heritage,
              <br />
              <span className="font-editorial italic text-gold">
                Presented at Table.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl font-editorial text-xl italic text-muted">
              {total} dishes across six categories ·{" "}
              {signatureCount} chef&rsquo;s signatures
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href={`/dining?table=${PRIMARY_DEMO_TABLE_ID}`}
                className="rounded-full border border-gold bg-gold/15 px-5 py-2.5 font-sans text-xs uppercase tracking-[0.25em] text-gold hover:bg-gold/25"
              >
                Order via Smart Dining Demo
              </Link>
            </div>
          </div>
        </section>

        {/* Category quick nav */}
        <nav className="sticky top-[73px] z-30 border-b border-edge bg-cocoa/90 backdrop-blur-md">
          <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-6 py-3 lg:px-10">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="rounded-full border border-edge px-4 py-1.5 font-sans text-[11px] uppercase tracking-[0.2em] text-muted hover:border-gold hover:text-gold"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Categories */}
        {CATEGORIES.map((c) => {
          const dishes = dishesInCategory(c.id);
          return (
            <section
              key={c.id}
              id={c.id}
              className="border-b border-edge/60 bg-cocoa py-20 scroll-mt-36"
            >
              <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
                <div className="mb-10 grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-end">
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
                      Category · {String(CATEGORIES.indexOf(c) + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-3 font-display text-[clamp(32px,4.5vw,48px)] leading-[1.02] text-paper">
                      {c.name}
                    </h2>
                    <p className="mt-3 font-sans text-sm text-muted">
                      {dishes.length} dishes · prices in Indian rupees.
                    </p>
                  </div>
                  <div className="relative hidden h-40 overflow-hidden rounded-sm border border-edge md:block">
                    <Image
                      src={img(c.heroImageKey)}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 40vw, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-cocoa via-cocoa/30 to-transparent" />
                  </div>
                </div>

                <ul className="divide-y divide-edge/60 border-y border-edge/60">
                  {dishes.map((d) => (
                    <li
                      key={d.id}
                      className="grid grid-cols-[1fr_auto] items-start gap-6 py-6"
                    >
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-3">
                          <h3 className="font-display text-xl text-paper">
                            {d.name}
                          </h3>
                          <DietDot type={d.dietary} />
                          {d.chefSignature && <HeritageSignatureBadge />}
                        </div>
                        <p className="font-editorial text-base italic text-muted">
                          {blurbFor(d.id)}
                        </p>
                      </div>
                      <div className="flex flex-col items-end text-right">
                        {typeof d.halfPricePaise === "number" ? (
                          <>
                            <p className="font-display text-lg text-gold">
                              {formatPaise(d.pricePaise)}
                              <span className="ml-1 font-sans text-[10px] uppercase tracking-[0.2em] text-muted">
                                Full
                              </span>
                            </p>
                            <p className="font-sans text-sm text-muted">
                              {formatPaise(d.halfPricePaise)}
                              <span className="ml-1 text-[10px] uppercase tracking-[0.2em]">
                                Half
                              </span>
                            </p>
                          </>
                        ) : (
                          <p className="font-display text-lg text-gold">
                            {formatPaise(d.pricePaise)}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}

        {/* Footer CTA */}
        <section className="bg-cocoa py-20">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center lg:px-10">
            <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
              Ready to taste it?
            </p>
            <h2 className="font-display text-[clamp(28px,4vw,42px)] text-paper">
              Scan a table or try the demo on this device.
            </h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/dining?table=${PRIMARY_DEMO_TABLE_ID}`}
                className="rounded-full border border-gold bg-gold px-6 py-3 font-sans text-xs uppercase tracking-[0.25em] text-cocoa hover:bg-gold/90"
              >
                Open Smart Dining Demo
              </Link>
              <Link
                href="/demo/qr-generator"
                className="rounded-full border border-paper/30 px-6 py-3 font-sans text-xs uppercase tracking-[0.25em] text-paper hover:border-gold hover:text-gold"
              >
                QR Generator
              </Link>
            </div>
          </div>
        </section>
      </main>

      <BrandFooter />
    </>
  );
}

function DietDot({ type }: { type: "veg" | "non-veg" }) {
  const color = type === "veg" ? "border-emerald-500/60 bg-emerald-500" : "border-rose-500/60 bg-rose-500";
  const label = type === "veg" ? "Veg" : "Non-veg";
  return (
    <span className="inline-flex items-center gap-1" title={label}>
      <span className={`inline-block h-2 w-2 rounded-xs border ${color}`} />
      <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-muted">
        {label}
      </span>
    </span>
  );
}

const BLURBS: Record<string, string> = {
  "paneer-tikka": "Cottage cheese marinated in yoghurt, kissed by clay-oven heat.",
  "crispy-corn": "Golden corn tossed with curry leaves and chilli crunch.",
  "chicken-boti-kebab": "Char-grilled boneless chicken, smoky and tender.",
  "prawn-tempura": "Coastal prawns in a feather-light tempura shell.",
  "kalahandi-biryani": "Twelve-hour dum biryani with heritage spice blend.",
  "paneer-butter-masala": "Velvet tomato gravy, fenugreek leaf finish.",
  "mutton-rogan-josh": "Slow-braised mutton with Kashmiri chilli and ginger.",
  "chicken-curry": "Clay-pot chicken simmered in heritage masala.",
  "veg-hakka-noodles": "Wok-tossed noodles with crisp garden vegetables.",
  "chilli-chicken": "Street-fusion favourite with chilli glaze and spring onion.",
  "schezwan-fried-rice": "Jasmine rice with fiery schezwan and crunchy aromatics.",
  "hakka-noodles": "Signature Hakka-style noodles, two portions.",
  "garlic-naan": "Tandoor-baked naan brushed with garlic and butter.",
  "lachha-paratha": "Flaky layered paratha, wood-fired crisp.",
  "jeera-rice": "Cumin-tempered basmati, fragrant and clean.",
  "shahi-gulab-jamun": "Warm milk dumplings in cardamom-rose syrup.",
  "kalahandi-sunset-cooler": "Botanical cooler of citrus, mint and toasted spice.",
};

function blurbFor(id: string): string {
  return BLURBS[id] ?? "";
}
