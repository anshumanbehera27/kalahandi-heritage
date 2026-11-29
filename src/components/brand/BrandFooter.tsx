import Link from "next/link";
import { AtSign, Phone, Mail, MessageCircle } from "lucide-react";
import { RESTAURANT, whatsappReserveUrl } from "@/data/restaurant";

export function BrandFooter() {
  return (
    <footer className="border-t border-edge bg-cocoa">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 md:grid-cols-4 lg:px-10">
        <div className="md:col-span-2">
          <p className="font-editorial italic text-gold">{RESTAURANT.since}</p>
          <h3 className="mt-2 font-display text-3xl text-paper">
            {RESTAURANT.name}
          </h3>
          <p className="mt-1 font-sans text-xs uppercase tracking-[0.25em] text-muted">
            {RESTAURANT.tagline}
          </p>
          <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-muted">
            A celebration of Odisha&apos;s rich culinary traditions, reimagined
            with regal elegance, authentic spices, and timeless hospitality.
          </p>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.25em] text-gold">
            Navigation
          </h4>
          <ul className="mt-4 flex flex-col gap-2 font-sans text-sm text-paper/90">
            <li><Link href="/" className="hover:text-gold">Home</Link></li>
            <li><Link href="/#our-story" className="hover:text-gold">Our Story</Link></li>
            <li><Link href="/menu" className="hover:text-gold">Royal Menu</Link></li>
            <li><Link href="/#gallery" className="hover:text-gold">Gallery</Link></li>
            <li><Link href="/#visit" className="hover:text-gold">Visit</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.25em] text-gold">
            Visit & Contact
          </h4>
          <p className="mt-4 font-sans text-sm leading-relaxed text-paper/90">
            {RESTAURANT.address.line1}
            <br />
            {RESTAURANT.address.line2}
          </p>
          <ul className="mt-4 flex flex-col gap-2 font-sans text-sm">
            <li>
              <a
                href={RESTAURANT.phone.href}
                className="inline-flex items-center gap-2 text-paper/90 hover:text-gold"
              >
                <Phone size={14} /> {RESTAURANT.phone.display}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${RESTAURANT.email}`}
                className="inline-flex items-center gap-2 text-paper/90 hover:text-gold"
              >
                <Mail size={14} /> {RESTAURANT.email}
              </a>
            </li>
            <li>
              <a
                href={RESTAURANT.instagram.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-paper/90 hover:text-gold"
              >
                <AtSign size={14} /> {RESTAURANT.instagram.handle}
              </a>
            </li>
            <li>
              <a
                href={whatsappReserveUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-gold"
              >
                <MessageCircle size={14} /> Reserve via WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-edge/60">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-2 px-6 py-5 font-sans text-xs text-muted md:flex-row md:items-center lg:px-10">
          <p>© 2026 The Kalahandi Heritage. All rights reserved.</p>
          <p className="text-[11px] uppercase tracking-[0.25em] text-ember">
            Smart Dining Prototype · Private Preview
          </p>
        </div>
      </div>
    </footer>
  );
}
