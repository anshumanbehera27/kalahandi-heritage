import Image from "next/image";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { RESTAURANT, whatsappReserveUrl } from "@/data/restaurant";
import { img } from "@/data/imageMap";

export function VisitSection() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    RESTAURANT.mapsQuery,
  )}`;

  return (
    <section id="visit" className="relative bg-cocoa py-24">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 md:grid-cols-[1.1fr_1fr] md:gap-16 lg:px-10">
        <div className="flex flex-col gap-6">
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
            Location &amp; Contact
          </p>
          <h2 className="font-display text-[clamp(32px,4.5vw,56px)] leading-[1.02] text-paper">
            Visit The Kalahandi Heritage.
          </h2>
          <p className="max-w-md font-sans text-sm leading-relaxed text-muted">
            Join us for an authentic modern Odia dining experience. Conveniently
            located on Junagarh Road, Bhawanipatna.
          </p>

          <div className="grid gap-4 border-t border-edge/60 pt-6 sm:grid-cols-2">
            <InfoBlock icon={<MapPin size={16} />} title="Our location">
              {RESTAURANT.address.line1}
              <br />
              {RESTAURANT.address.line2}
            </InfoBlock>
            <InfoBlock icon={<Phone size={16} />} title="Direct call">
              <a href={RESTAURANT.phone.href} className="hover:text-gold">
                {RESTAURANT.phone.display}
              </a>
            </InfoBlock>
            <InfoBlock icon={<Mail size={16} />} title="Email">
              <a
                href={`mailto:${RESTAURANT.email}`}
                className="hover:text-gold"
              >
                {RESTAURANT.email}
              </a>
            </InfoBlock>
            <InfoBlock icon={<Clock size={16} />} title="Dining hours">
              Tue – Sun · 12:00 PM – 3:30 PM
              <br />
              Tue – Sun · 7:00 PM – 11:00 PM
              <br />
              <span className="text-ember">Mon · Closed for herb prep</span>
            </InfoBlock>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <a
              href={whatsappReserveUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold bg-gold px-6 py-3 font-sans text-xs uppercase tracking-[0.25em] text-cocoa hover:bg-gold/90"
            >
              <MessageCircle size={14} /> Reserve via WhatsApp
            </a>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/30 px-6 py-3 font-sans text-xs uppercase tracking-[0.25em] text-paper hover:border-gold hover:text-gold"
            >
              Open Google Maps
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-sm border border-edge">
          <div className="relative aspect-[4/5] w-full">
            <Image
              src={img("temple")}
              alt="Maa Manikeswari Temple — the sacred heart of Kalahandi"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cocoa via-cocoa/20 to-transparent" />
          </div>
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
              The sacred heart
            </p>
            <p className="mt-1 font-editorial text-xl italic text-paper">
              Maa Manikeswari — our divine blessing, our beginning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoBlock({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <p className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.25em] text-gold">
        {icon} {title}
      </p>
      <p className="font-sans text-sm leading-relaxed text-paper/90">
        {children}
      </p>
    </div>
  );
}
