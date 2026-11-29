"use client";

import QRCode from "qrcode";
import { pdf } from "@react-pdf/renderer";
import type { DiningTable } from "@/data/tables";
import { QR_BRAND } from "@/lib/qrConfig";
import { TableCardsPdfDoc, type TableQrEntry } from "./TableCardsPdfDoc";
import { img } from "@/data/imageMap";

const triggerDownload = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const generateQrDataUrl = async (url: string): Promise<string> =>
  QRCode.toDataURL(url, {
    errorCorrectionLevel: QR_BRAND.level,
    margin: 1,
    color: { dark: QR_BRAND.fg, light: QR_BRAND.bg },
    width: 600,
  });

// Fetch the public logo PNG and convert to data URL so @react-pdf can embed it.
let cachedLogoDataUrl: string | null = null;
const loadLogoDataUrl = async (): Promise<string> => {
  if (cachedLogoDataUrl) return cachedLogoDataUrl;
  const res = await fetch(img("logo"));
  const blob = await res.blob();
  cachedLogoDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () =>
      typeof reader.result === "string"
        ? resolve(reader.result)
        : reject(new Error("Logo read failed"));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
  return cachedLogoDataUrl;
};

export async function downloadAllCardsPdf({
  entries,
  footerText,
}: {
  entries: { table: DiningTable; url: string }[];
  footerText?: string;
}) {
  const logoDataUrl = await loadLogoDataUrl();

  const rendered: TableQrEntry[] = await Promise.all(
    entries.map(async ({ table, url }) => ({
      table,
      url,
      qrDataUrl: await generateQrDataUrl(url),
    })),
  );

  const blob = await pdf(
    TableCardsPdfDoc({ entries: rendered, logoDataUrl, footerText }),
  ).toBlob();
  triggerDownload(blob, "kalahandi-table-qr-cards-A4-6up.pdf");
}

export async function downloadSingleCardPdf({
  table,
  url,
  footerText,
}: {
  table: DiningTable;
  url: string;
  footerText?: string;
}) {
  const logoDataUrl = await loadLogoDataUrl();
  const qrDataUrl = await generateQrDataUrl(url);
  const blob = await pdf(
    TableCardsPdfDoc({
      entries: [{ table, url, qrDataUrl }],
      logoDataUrl,
      footerText,
    }),
  ).toBlob();
  triggerDownload(blob, `kalahandi-table-${table.id}.pdf`);
}
