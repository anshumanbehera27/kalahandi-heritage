"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { CATEGORIES } from "@/data/categories";
import { DISHES_BY_ID, dishesInCategory } from "@/data/menu";
import { img, type ImageKey } from "@/data/imageMap";
import { useReducedMotion } from "@/lib/motion";

const BLURBS: Record<string, string> = {
  starters: "Smoky marinades, crispy bites, and clay-oven heat.",
  mains: "North Indian legacies, dum-slow curries, and regional gems.",
  chinese: "Wok-tossed noodles and zesty street fusion.",
  "breads-rice": "Tandoor-fired breads and fragrant long grains.",
  sweets: "Cardamom syrup and festive confections.",
  beverages: "Botanical coolers and artisanal shakes.",
};

export function CategoryTiltGrid() {
  return (
    <section className="relative bg-cocoa py-24">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col items-start gap-3">
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
            Modern Flavours
          </p>
          <h2 className="font-display text-[clamp(32px,4.5vw,56px)] leading-[1.02] text-paper">
            Explore our Flavours.
          </h2>
          <p className="max-w-xl font-sans text-sm leading-relaxed text-muted">
            Six curated categories, each anchored by a chef&rsquo;s signature.
            Tap into any flavour journey.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const signature = DISHES_BY_ID[c.signatureDishId];
            const count = dishesInCategory(c.id).length;
            return (
              <TiltCard
                key={c.id}
                imageKey={c.heroImageKey}
                title={c.name}
                blurb={BLURBS[c.id] ?? ""}
                signatureName={signature?.name}
                count={count}
                href={`/menu#${c.id}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TiltCard({
  imageKey,
  title,
  blurb,
  signatureName,
  count,
  href,
}: {
  imageKey: ImageKey;
  title: string;
  blurb: string;
  signatureName?: string;
  count: number;
  href: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);

  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const glowX = useSpring(useMotionValue(50), { stiffness: 180, damping: 22 });
  const glowY = useSpring(useMotionValue(50), { stiffness: 180, damping: 22 });

  const transform = useMotionTemplate`perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  const glow = useMotionTemplate`radial-gradient(240px at ${glowX}% ${glowY}%, rgba(216,180,120,0.18), transparent 60%)`;

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 10);
    rx.set((0.5 - py) * 8);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transform }}
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: 0.25 }}
      className="group relative isolate block overflow-hidden rounded-sm border border-edge bg-panel transition-shadow hover:shadow-[0_12px_50px_-20px_rgba(216,180,120,0.5)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={img(imageKey)}
          alt=""
          fill
          sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoa via-cocoa/40 to-transparent" />
        <motion.div
          style={{ backgroundImage: glow }}
          className="pointer-events-none absolute inset-0"
        />
      </div>
      <div className="relative flex flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-2xl text-paper">{title}</h3>
          <span className="rounded-full border border-edge px-2 py-0.5 font-sans text-[10px] uppercase tracking-[0.2em] text-muted">
            {count} dishes
          </span>
        </div>
        <p className="font-sans text-sm leading-relaxed text-muted">{blurb}</p>
        {signatureName && (
          <p className="mt-1 font-editorial text-sm italic text-gold">
            Signature · {signatureName}
          </p>
        )}
      </div>
    </motion.a>
  );
}
