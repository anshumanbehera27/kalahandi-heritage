"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { img } from "@/data/imageMap";
import { RESTAURANT } from "@/data/restaurant";
import { useReducedMotion } from "@/lib/motion";
import { useDiningStore } from "@/lib/store/diningStore";

export interface WarmWelcomeSplashProps {
  tableId: string;
  durationMs?: number;
}

export function WarmWelcomeSplash({
  tableId,
  durationMs = 1500,
}: WarmWelcomeSplashProps) {
  const reduced = useReducedMotion();
  const splashMode = useDiningStore((s) => s.splashMode);
  const cinematic = splashMode === "cinematic";
  const total = cinematic ? durationMs * 2 : durationMs;

  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setVisible(false), total);
    return () => window.clearTimeout(t);
  }, [total]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Skip welcome splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-[90] flex cursor-pointer items-center justify-center overflow-hidden bg-cocoa"
        >
          <Image
            src={img("hero-dish-dark")}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-60"
          />
          {/* Radial vignette */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(25,23,16,0.35) 0%, rgba(25,23,16,0.85) 65%, #191710 100%)",
            }}
          />
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: reduced ? 1 : 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[55vh]"
            style={{
              background:
                "radial-gradient(ellipse 55% 55% at 50% 0%, rgba(216,180,120,0.5) 0%, rgba(216,180,120,0.12) 40%, rgba(25,23,16,0) 75%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-5 px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Image
                src={img("logo")}
                alt=""
                width={72}
                height={72}
                className="h-16 w-16 object-contain"
                priority
              />
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="font-sans text-[10px] uppercase tracking-[0.4em] text-gold"
            >
              {RESTAURANT.name}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: reduced ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="font-display text-4xl text-paper sm:text-5xl"
            >
              Welcome to{" "}
              <span className="font-editorial italic text-gold">Table {tableId}</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.55 }}
              className="font-editorial text-lg italic text-muted"
            >
              {RESTAURANT.essence}
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.4, delay: 0.75 }}
              className="mt-2 font-sans text-[10px] uppercase tracking-[0.3em] text-muted"
            >
              Tap to continue
            </motion.p>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
