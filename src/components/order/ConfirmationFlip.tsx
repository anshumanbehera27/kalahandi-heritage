"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { DemoOrder } from "@/types/dining";
import { DISHES_BY_ID } from "@/data/menu";
import { formatPaise } from "@/lib/pricing";
import { img } from "@/data/imageMap";
import { useReducedMotion } from "@/lib/motion";
import { SparklesBurst } from "./SparklesBurst";

export interface ConfirmationFlipProps {
  order: DemoOrder;
}

export function ConfirmationFlip({ order }: ConfirmationFlipProps) {
  const reduced = useReducedMotion();
  const [sparkleTrigger, setSparkleTrigger] = useState(0);

  useEffect(() => {
    const id = window.setTimeout(() => setSparkleTrigger((t) => t + 1), 300);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <section className="relative isolate">
      <div className="relative mx-auto flex max-w-xl flex-col items-stretch gap-0 rounded-sm border border-gold/60 bg-panel p-6 shadow-[0_30px_80px_-30px_rgba(216,180,120,0.3)]">
        <SparklesBurst trigger={sparkleTrigger} />
        <div className="relative">
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold"
          >
            Order placed · Table {order.tableId}
          </motion.p>
          <motion.h1
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-2 font-display text-3xl text-paper"
          >
            Your order <span className="font-editorial italic text-gold">is in.</span>
          </motion.h1>
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="mt-2 font-editorial text-base italic text-muted"
          >
            Demo reference{" "}
            <span className="font-sans text-gold">{order.id}</span>. No real
            order is placed — this is a presentation walkthrough.
          </motion.p>
        </div>

        <ul className="relative mt-6 flex flex-col gap-2 border-t border-edge/60 pt-5">
          {order.lines.map((l, idx) => {
            const dish = DISHES_BY_ID[l.dishId];
            if (!dish) return null;
            return (
              <motion.li
                key={`${l.dishId}-${idx}`}
                initial={
                  reduced
                    ? { opacity: 1, y: 0, scale: 1 }
                    : {
                        opacity: 0,
                        y: 40 - idx * 8,
                        scale: 0.94,
                        rotateX: 20,
                      }
                }
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                transition={{
                  duration: 0.55,
                  delay: reduced ? 0 : 0.35 + idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-[36px_1fr_auto] items-center gap-3"
              >
                <div className="relative h-9 w-9 overflow-hidden rounded-sm border border-edge/60">
                  <Image
                    src={img(dish.imageKey)}
                    alt=""
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-base text-paper">
                    {l.name}
                  </p>
                  <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-muted">
                    {l.portion === "half" ? "Half" : "Full"} · ×{l.quantity}
                    {l.note ? ` · "${l.note}"` : ""}
                  </p>
                </div>
                <p className="font-display text-sm text-gold">
                  {formatPaise(l.unitPricePaise * l.quantity)}
                </p>
              </motion.li>
            );
          })}
        </ul>

        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: reduced ? 0 : 0.9 }}
          className="relative mt-4 flex items-center justify-between border-t border-edge/60 pt-4"
        >
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-muted">
            Order total
          </span>
          <span className="font-display text-2xl text-gold">
            {formatPaise(order.totalPaise)}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
