"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { img } from "@/data/imageMap";
import { useReducedMotion } from "@/lib/motion";

const BEATS = [
  {
    index: "01",
    title: "Forest Terroir",
    body: "Wild forest botanicals, cold-pressed mustard oil, and indigenous unpolished grains from the sacred red soil and mist-draped sal forests of Kalahandi.",
  },
  {
    index: "02",
    title: "Clay & Dum Embers",
    body: "Unglazed earthen handis dough-sealed and slow-braised over fragrant wood charcoal — twelve hours of patient, wood-fired reverence.",
  },
  {
    index: "03",
    title: "Imperial Banquets",
    body: "Secret recipes from princely durbar feasts, preserved in their original opulence under arched teak woodwork and brass chandeliers.",
  },
];

export function OurStoryPinned() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1.05, 1.15]);
  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "-6%"]);
  const vignette = useTransform(scrollYProgress, [0, 0.5, 1], [0.55, 0.4, 0.55]);

  return (
    <section
      id="our-story"
      ref={sectionRef}
      className="relative bg-cocoa"
      style={{ height: reduced ? "auto" : "280vh" }}
    >
      <div className="sticky top-0 flex min-h-[100svh] w-full items-stretch">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 py-24 md:grid-cols-[1.1fr_1fr] md:gap-16 lg:px-10">
          {/* Pinned image */}
          <div className="relative hidden overflow-hidden rounded-sm border border-edge md:block">
            <motion.div style={{ scale: imageScale, y: imageY }} className="absolute inset-0">
              <Image
                src={img("story-dining")}
                alt="The Kalahandi Heritage dining room"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>
            <motion.div
              style={{ opacity: vignette }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa via-cocoa/30 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
                The Imperial Durbar Hall
              </p>
              <p className="mt-1 font-editorial text-xl italic text-paper">
                Hand-carved teak arches &amp; brass chandeliers
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-10 md:pr-4">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
                From Sacred Hearths
              </p>
              <h2 className="mt-3 font-display text-[clamp(32px,4.5vw,56px)] leading-[1.02] text-paper">
                to Modern Tables.
              </h2>
              <p className="mt-4 max-w-md font-editorial text-xl italic text-muted">
                &ldquo;A living sanctuary where centuries of oral culinary
                folklore are preserved with quiet nobility and modern fine-dine
                grace.&rdquo;
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {BEATS.map((b) => (
                <motion.div
                  key={b.index}
                  initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="grid grid-cols-[auto_1fr] gap-6 border-t border-edge/60 pt-5"
                >
                  <span className="font-editorial text-3xl italic text-gold">
                    {b.index}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-paper">
                      {b.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
                      {b.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-edge/60 pt-6 sm:grid-cols-4">
              {[
                ["25+", "Imperial recipes"],
                ["100%", "Authentic spices"],
                ["12 hrs", "Charcoal dum"],
                ["4.9 ★", "Patron rating"],
              ].map(([n, label]) => (
                <div key={label}>
                  <p className="font-display text-2xl text-gold">{n}</p>
                  <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.2em] text-muted">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
