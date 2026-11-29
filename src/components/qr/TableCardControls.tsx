"use client";

import { useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import {
  ExternalLink,
  Copy,
  Download,
  Printer,
  Check,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useDiningStore } from "@/lib/store/diningStore";
import {
  resolveTable,
  type DiningTable,
  type TableZone,
  TABLE_ZONES,
} from "@/data/tables";
import { buildTableUrl } from "@/lib/tableUrl";
import { QR_BRAND } from "@/lib/qrConfig";
import { img } from "@/data/imageMap";
import { TableCardPreview } from "./TableCardPreview";
import { downloadSingleCardPdf } from "./pdf-actions";

const EMPTY_OVERRIDE = {};

export interface TableCardControlsProps {
  table: DiningTable;
  origin: string | null;
}

export function TableCardControls({ table, origin }: TableCardControlsProps) {
  const override = useDiningStore(
    (s) => s.tableOverrides[table.id] ?? EMPTY_OVERRIDE,
  );
  const setCapacity = useDiningStore((s) => s.setTableCapacity);
  const setZone = useDiningStore((s) => s.setTableZone);

  const resolved = resolveTable(table, override);
  const url = origin ? buildTableUrl(origin, table.id) : "";

  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const hiddenCanvasRef = useRef<HTMLDivElement>(null);

  const copyUrl = async () => {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* noop */
    }
  };

  const downloadPng = () => {
    const canvas = hiddenCanvasRef.current?.querySelector("canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `kh-table-${table.id}.png`;
    link.href = (canvas as HTMLCanvasElement).toDataURL("image/png");
    link.click();
  };

  const downloadCardPdf = async () => {
    if (!url) return;
    setPdfBusy(true);
    try {
      await downloadSingleCardPdf({ table: resolved, url });
    } finally {
      setPdfBusy(false);
    }
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-sm border border-edge bg-panel">
      {/* header */}
      <header className="flex items-start justify-between gap-3 border-b border-edge/60 p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-gold/60 bg-gold/15 font-display text-lg text-gold">
            {table.id}
          </span>
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-muted">
              Table
            </p>
            <p className="font-display text-base text-paper">
              Table {table.id}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-1 rounded-sm border border-edge px-2 py-1 font-sans text-[10px] uppercase tracking-[0.2em] text-muted hover:border-gold hover:text-gold"
          aria-expanded={expanded}
        >
          {expanded ? (
            <>
              Collapse <ChevronUp size={12} />
            </>
          ) : (
            <>
              Expand <ChevronDown size={12} />
            </>
          )}
        </button>
      </header>

      {/* body */}
      <div className="grid grid-cols-[auto_1fr] gap-4 p-4">
        <div
          className="flex items-center justify-center rounded-sm border border-edge/60 p-2"
          style={{ backgroundColor: QR_BRAND.bg }}
        >
          <div ref={hiddenCanvasRef}>
            <QRCodeCanvas
              value={url || "https://example.com/dining?table=00"}
              size={96}
              level={QR_BRAND.level}
              bgColor={QR_BRAND.bg}
              fgColor={QR_BRAND.fg}
              imageSettings={{
                src: img("logo"),
                height: 18,
                width: 18,
                excavate: true,
              }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2">
            <label className="flex flex-col gap-1">
              <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-muted">
                Capacity
              </span>
              <input
                type="number"
                min={1}
                max={20}
                value={resolved.capacity}
                onChange={(e) => {
                  const v = Number.parseInt(e.target.value, 10);
                  if (Number.isFinite(v) && v >= 1 && v <= 20) {
                    setCapacity(table.id, v);
                  }
                }}
                className="w-full rounded-sm border border-edge bg-cocoa px-2 py-1 font-sans text-sm text-paper outline-none focus:border-gold"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-muted">
                Zone
              </span>
              <select
                value={resolved.zone}
                onChange={(e) => setZone(table.id, e.target.value as TableZone)}
                className="w-full rounded-sm border border-edge bg-cocoa px-2 py-1 font-sans text-sm text-paper outline-none focus:border-gold"
              >
                {TABLE_ZONES.map((z) => (
                  <option key={z} value={z} className="bg-cocoa">
                    {z}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="line-clamp-1 font-sans text-[11px] text-muted" title={url}>
            {url || "Set demo origin above to generate URL"}
          </p>

          <div className="flex flex-wrap gap-1">
            <a
              href={url || undefined}
              target="_blank"
              rel="noreferrer"
              aria-disabled={!url}
              className="inline-flex items-center gap-1 rounded-sm border border-edge px-2 py-1 font-sans text-[10px] uppercase tracking-[0.2em] text-muted hover:border-gold hover:text-gold"
              title="Open guest view"
            >
              <ExternalLink size={12} /> Open
            </a>
            <button
              type="button"
              onClick={copyUrl}
              disabled={!url}
              className="inline-flex items-center gap-1 rounded-sm border border-edge px-2 py-1 font-sans text-[10px] uppercase tracking-[0.2em] text-muted hover:border-gold hover:text-gold disabled:opacity-50"
              title="Copy URL"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}{" "}
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              type="button"
              onClick={downloadPng}
              disabled={!url}
              className="inline-flex items-center gap-1 rounded-sm border border-edge px-2 py-1 font-sans text-[10px] uppercase tracking-[0.2em] text-muted hover:border-gold hover:text-gold disabled:opacity-50"
              title="Download QR PNG"
            >
              <Download size={12} /> PNG
            </button>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-edge/60 p-5">
          <TableCardPreview table={resolved} url={url || ""} size={260} />
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={downloadCardPdf}
              disabled={!url || pdfBusy}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-gold bg-gold/15 px-4 py-2 font-sans text-xs uppercase tracking-[0.2em] text-gold hover:bg-gold/25 disabled:opacity-50"
            >
              <Download size={14} />
              {pdfBusy ? "Preparing…" : "Branded PDF"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-edge px-4 py-2 font-sans text-xs uppercase tracking-[0.2em] text-muted hover:border-gold hover:text-gold"
            >
              <Printer size={14} /> Print
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
