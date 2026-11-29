"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { PRIMARY_DEMO_TABLE_ID } from "@/data/tables";
import { img } from "@/data/imageMap";
import { useReducedMotion } from "@/lib/motion";

const WORDS = ["Rooted", "in", "heritage.", "Made", "to", "be", "shared."];

export function HeroLamp() {
  const reduced = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-cocoa">
      {/* Background image with vignette */}
      <Image
        src={img("hero-dish-dark")}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 55%, rgba(0,0,0,0.25) 0%, rgba(25,23,16,0.75) 55%, #191710 90%)",
        }}
      />

      {/* Lamp — radial gradient grows in */}
      <motion.div
        aria-hidden
        initial={reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[70vh]"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 0%, rgba(216,180,120,0.55) 0%, rgba(216,180,120,0.15) 35%, rgba(25,23,16,0) 70%)",
        }}
      />
      <motion.div
        aria-hidden
        initial={reduced ? { opacity: 0.45 } : { opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <motion.p
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sans text-[11px] uppercase tracking-[0.42em] text-gold"
        >
          {RESTAURANT.since} · A Culinary Journey
        </motion.p>

        <motion.h1
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 font-display text-[clamp(44px,8vw,88px)] leading-[0.95] text-paper"
        >
          <span className="block">Where Heritage</span>
          <span className="block text-gold">
            <em className="font-editorial not-italic">meets</em> Fine Dining.
          </span>
        </motion.h1>

        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2 font-editorial text-xl italic text-muted sm:text-2xl">
          {WORDS.map((w, i) => (
            <motion.span
              key={`${w}-${i}`}
              initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: reduced ? 0 : 0.8 + i * 0.06,
                ease: "easeOut",
              }}
            >
              {w}
            </motion.span>
          ))}
        </p>

        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: reduced ? 0 : 1.4 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5"
        >
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold px-6 py-3 font-sans text-xs uppercase tracking-[0.25em] text-cocoa transition-all hover:bg-gold/90"
          >
            Explore Menu <ArrowRight size={14} />
          </Link>
          <Link
            href={`/dining?table=${PRIMARY_DEMO_TABLE_ID}`}
            className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 font-sans text-xs uppercase tracking-[0.25em] text-paper transition-colors hover:border-gold hover:text-gold"
          >
            Try Smart Dining Demo
          </Link>
        </motion.div>

        <motion.div
          initial={reduced ? { opacity: 0.6 } : { opacity: 0, y: -4 }}
          animate={{ opacity: 0.6, y: 0 }}
          transition={{ duration: 0.6, delay: reduced ? 0 : 1.8 }}
          className="pointer-events-none absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-muted">
            Scroll
          </span>
          <ChevronDown size={16} className="text-muted" />
        </motion.div>
      </div>
    </section>
  );
}
