"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, RESTAURANT } from "@/data/restaurant";
import { PRIMARY_DEMO_TABLE_ID } from "@/data/tables";
import { img } from "@/data/imageMap";
import { cn } from "@/lib/cn";

export function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-edge/60 bg-cocoa/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-3 font-display text-lg leading-none tracking-wide text-paper"
        >
          <Image
            src={img("logo")}
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 object-contain"
            priority
          />
          <span className="hidden flex-col sm:flex">
            <span className="text-base leading-tight text-paper">
              {RESTAURANT.name}
            </span>
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted">
              {RESTAURANT.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-sans text-sm uppercase tracking-[0.18em] text-muted transition-colors hover:text-paper"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={`/dining?table=${PRIMARY_DEMO_TABLE_ID}`}
            className={cn(
              "rounded-full border border-gold/70 bg-gold/15 px-4 py-2 font-sans text-xs uppercase tracking-[0.18em] text-gold",
              "transition-all hover:bg-gold/25 hover:shadow-[0_0_24px_rgba(216,180,120,0.25)]",
            )}
          >
            Smart Dining Demo
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-sm border border-edge p-2 text-paper lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-edge bg-cocoa lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col divide-y divide-edge/50 px-5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-sans text-sm uppercase tracking-[0.18em] text-paper"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
