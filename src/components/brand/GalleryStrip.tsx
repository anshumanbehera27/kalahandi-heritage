"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { img, type ImageKey } from "@/data/imageMap";
import { useReducedMotion } from "@/lib/motion";

const ROW_A: { key: ImageKey; label: string }[] = [
  { key: "ambience-1", label: "Durbar Lounge" },
  { key: "space-1", label: "Private Suite" },
  { key: "ambience-3", label: "Evening Light" },
  { key: "space-2", label: "Chef's Counter" },
  { key: "ambience-2", label: "Teak Arches" },
];
const ROW_B: { key: ImageKey; label: string }[] = [
  { key: "events-1", label: "Banquets" },
  { key: "ambience-5", label: "Amber Candlelight" },
  { key: "space-3", label: "Garden Terrace" },
  { key: "events-2", label: "Celebrations" },
  { key: "ambience-4", label: "Durbar Hall" },
];

export function GalleryStrip() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const xLeft = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "-18%"]);
  const xRight = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "18%"]);

  return (
    <section id="gallery" ref={ref} className="relative overflow-hidden bg-cocoa py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex flex-col items-start gap-3">
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
            Our Space
          </p>
          <h2 className="font-display text-[clamp(32px,4.5vw,56px)] leading-[1.02] text-paper">
            A place to dine, relax and create memories.
          </h2>
          <p className="max-w-xl font-sans text-sm leading-relaxed text-muted">
            Elegant interiors, warm lighting, and a calm ambience — equally at
            home for family dinners, private suites, or quiet meals with loved
            ones.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <motion.div style={{ x: xLeft }} className="flex gap-6 px-6 lg:px-10">
          {[...ROW_A, ...ROW_A].map((item, i) => (
            <Tile key={`a-${i}`} imageKey={item.key} label={item.label} />
          ))}
        </motion.div>
        <motion.div style={{ x: xRight }} className="flex gap-6 px-6 lg:px-10">
          {[...ROW_B, ...ROW_B].map((item, i) => (
            <Tile key={`b-${i}`} imageKey={item.key} label={item.label} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Tile({ imageKey, label }: { imageKey: ImageKey; label: string }) {
  return (
    <div className="relative h-56 w-72 flex-none overflow-hidden rounded-sm border border-edge sm:h-72 sm:w-96">
      <Image
        src={img(imageKey)}
        alt=""
        fill
        sizes="(min-width: 640px) 384px, 288px"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cocoa via-cocoa/30 to-transparent" />
      <p className="absolute bottom-3 left-4 font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
        {label}
      </p>
    </div>
  );
}
