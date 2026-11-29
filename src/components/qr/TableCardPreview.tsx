"use client";

import { QRCodeCanvas } from "qrcode.react";
import type { DiningTable } from "@/data/tables";
import { QR_BRAND } from "@/lib/qrConfig";
import { RESTAURANT } from "@/data/restaurant";
import { img } from "@/data/imageMap";

export interface TableCardPreviewProps {
  table: DiningTable;
  url: string;
  size?: number;
  footerText?: string;
}

export function TableCardPreview({
  table,
  url,
  size = 320,
  footerText = "DEMO EXPERIENCE",
}: TableCardPreviewProps) {
  const qrSize = Math.round(size * 0.58);
  const logoSize = Math.round(qrSize * QR_BRAND.logoRatio);

  return (
    <div
      className="relative mx-auto flex flex-col items-center justify-between overflow-hidden rounded-sm"
      style={{
        width: size,
        aspectRatio: "90 / 140",
        backgroundColor: QR_BRAND.bg,
        color: QR_BRAND.fg,
        boxShadow: "0 24px 60px -30px rgba(0,0,0,0.65)",
        border: "1px solid rgba(25,23,16,0.14)",
      }}
    >
      {/* Gold hairline inset frame */}
      <div
        className="pointer-events-none absolute inset-2 rounded-xs"
        style={{ border: "1px solid rgba(216,180,120,0.75)" }}
      />

      <div className="flex w-full flex-col items-center gap-1 px-5 pt-6 text-center">
        <p
          className="font-sans text-[9px] uppercase"
          style={{ letterSpacing: "0.32em", color: "#665032" }}
        >
          Est. 2026
        </p>
        <p
          className="font-display text-[13px] leading-tight"
          style={{ color: QR_BRAND.fg }}
        >
          {RESTAURANT.name}
        </p>
        <p
          className="font-editorial italic"
          style={{ color: "#665032", fontSize: 10 }}
        >
          — Dining with a Story —
        </p>
      </div>

      <div className="relative flex items-center justify-center" style={{ padding: 10 }}>
        <div
          className="relative rounded-xs"
          style={{
            padding: 8,
            backgroundColor: QR_BRAND.bg,
            boxShadow: "inset 0 0 0 1px rgba(25,23,16,0.08)",
          }}
        >
          <QRCodeCanvas
            value={url}
            size={qrSize}
            level={QR_BRAND.level}
            bgColor={QR_BRAND.bg}
            fgColor={QR_BRAND.fg}
            imageSettings={{
              src: img("logo"),
              height: logoSize,
              width: logoSize,
              excavate: true,
            }}
          />
        </div>
      </div>

      <div className="flex w-full flex-col items-center gap-1 px-5 pb-5 text-center">
        <p
          className="font-display"
          style={{ color: QR_BRAND.fg, fontSize: 24, letterSpacing: "0.08em" }}
        >
          TABLE {table.id}
        </p>
        <p
          className="font-sans text-[9px] uppercase"
          style={{ letterSpacing: "0.32em", color: "#665032" }}
        >
          Scan · Explore · Order
        </p>
        <div
          className="mt-3 flex w-full items-center gap-2 font-sans text-[9px] uppercase"
          style={{ letterSpacing: "0.3em", color: "#665032" }}
        >
          <span className="h-px flex-1" style={{ backgroundColor: "rgba(102,80,50,0.5)" }} />
          <span>{footerText}</span>
          <span className="h-px flex-1" style={{ backgroundColor: "rgba(102,80,50,0.5)" }} />
        </div>
      </div>
    </div>
  );
}
